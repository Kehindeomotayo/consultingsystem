require('dotenv').config();
const jwt = require('jsonwebtoken');
const cookie = require('cookie');
const http = require('http');
const socketIO = require('socket.io');
const app = require('./app');
const { sequelize } = require('./config/database');
const logger = require('./utils/logger');
const Consultation = require('./models/consultation');
const Message = require('./models/message');
const { sendNotification } = require('./controllers/notificationController');
const SupportTicket = require('./models/supportTicket');

const SUPPORT_ROOM = 'support_room';
const ADMIN_ROLE = 'admin';
const SUPPORT_AGENT_ROLE = 'support_agent';

const activeSupportUsers = new Map();

// Get port from environment and store in Express
const port = normalizePort(process.env.BACKEND_PORT || '3001');
app.set('port', port);

// Create HTTP server
const server = http.createServer(app);

const io = socketIO(server, {
    cors: {
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST'],
        credentials: true
    },
    serveClient: false,
    pingInterval: 10000,
    pingTimeout: 5000,
    cookie: false
});

server.setMaxListeners(20);

// socket authentication middleware
io.use((socket, next) => {
    const rawCookie = socket.handshake.headers.cookie;
    if (!rawCookie) return next(new Error('No cookie found'));

    const parsed = cookie.parse(rawCookie);
    const token = parsed.token;
    if (!token) return next(new Error('No token found'));

    // Verify JWT token

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return next(new Error('Authentication error'));
        socket.user = decoded;
        next();
    });
});

//connection handler
io.on('connection', (socket) => {
    console.log(`User ${socket.user.id} connected`);

    console.log(`User ${JSON.stringify(socket.user)} role: ${socket.user.role}`);

    socket.on('request-support', async ({ subject, description, category }) => {
        try {
            // Create new support ticket
            const ticket = await SupportTicket.create({
                userId: socket.user.id,
                subject,
                description,
                category,
                status: 'open'
            });

            // Create associated consultation
            const consultation = await Consultation.create({
                patientId: socket.user.id,
                type: 'support',
                status: 'pending',
                supportTicketId: ticket.id
            });

            // Update ticket with consultation ID
            await ticket.update({ consultationId: consultation.id });

            // Join support room
            const supportRoom = `support_ticket_${ticket.id}`;
            socket.join(supportRoom);

            // Notify available agents
            io.to('support_agents').emit('new-ticket', {
                ticketId: ticket.id,
                userId: socket.user.id,
                userInfo: {
                    name: socket.user.name,
                    email: socket.user.email
                },
                subject,
                category,
                room: supportRoom,
                createdAt: ticket.createdAt
            });

            socket.emit('ticket-created', {
                ticketId: ticket.id,
                room: supportRoom,
                status: 'Waiting for agent assignment'
            });

        } catch (error) {
            console.error('Error creating support ticket:', error);
            socket.emit('support-error', { error: 'Failed to create support ticket' });
        }
    });

    socket.on('join-support', async () => {
        try {
            if (socket.user.role === ADMIN_ROLE || socket.user.role === SUPPORT_AGENT_ROLE) {
                socket.join(SUPPORT_ROOM);
                console.log(`Admin/Support ${socket.user.id} joined support room`);
                socket.emit('support-status', { message: 'You are now available for support' });
            } else {
                // Create a unique room for each user's support session
                if (activeSupportUsers.has(socket.user.id)) {
                    socket.emit('support-error', { error: 'Already in support' });
                    return;
                }

                activeSupportUsers.set(socket.user.id, {
                    socketId: socket.id,
                    joinedAt: new Date()
                });

                console.log(`User ${socket.user.id} joined support`);

                const userSupportRoom = `user_support_${socket.user.id}`;
                socket.join(userSupportRoom);

                // Notify admins/support agents
                io.to(SUPPORT_ROOM).emit('new-support-request', {
                    userId: socket.user.id,
                    userInfo: {
                        name: socket.user.name,
                        email: socket.user.email
                    },
                    room: userSupportRoom
                });

                socket.emit('support-status', {
                    message: 'Support request received. An agent will be with you shortly.',
                    room: userSupportRoom
                });
            }
        } catch (error) {
            console.error('Error joining support:', error);
            socket.emit('support-error', { error: 'Failed to connect to support' });
        }
    });

    socket.on('accept-support-request', ({ userId }) => {
        if (socket.user.role === ADMIN_ROLE || socket.user.role === SUPPORT_AGENT_ROLE) {
            const userSupportRoom = `user_support_${userId}`;
            socket.join(userSupportRoom);
            io.to(userSupportRoom).emit('support-accepted', {
                agentId: socket.user.id,
                agentName: socket.user.name
            });
        }
    });

    socket.on('send-support-message', async ({ room, content }) => {
        try {
            // Save message to database if needed
            const message = {
                room,
                senderId: socket.user.id,
                senderName: socket.user.name,
                content,
                timestamp: new Date()
            };

            // Broadcast to the specific support room
            io.to(room).emit('new-support-message', message);

            // Send notification to other participants
            const recipients = Array.from(io.sockets.adapter.rooms.get(room)) || [];
            recipients.forEach(recipientId => {
                if (recipientId !== socket.id) {
                    io.to(recipientId).emit('support-notification', {
                        message: `New message from ${socket.user.name}`
                    });
                }
            });
        } catch (error) {
            console.error('Error sending support message:', error);
            socket.emit('support-error', { error: 'Failed to send message' });
        }
    });

    socket.on('end-support-session', ({ room }) => {
        io.to(room).emit('support-ended', {
            message: 'The support session has ended'
        });

        if (activeSupportUsers.has(socket.user.id)) {
            activeSupportUsers.delete(socket.user.id);
            console.log(`User ${socket.user.id} left support`);
        }
        // Clean up rooms
        socket.leave(room);
    });

    // join consulttion rooms if needed
    socket.on('join-consultation', async (consultationId) => {
        try {
            if (!consultationId) {
                socket.emit('error', { message: 'Consultation ID is required' });
                return;
            }

            const consultation = await Consultation.findOne({ where: { id: consultationId } });
            if (!consultation) {
                socket.emit('error', { message: 'Consultation not found' });
                return;
            }

            socket.join(`consultation_${consultationId}`);
            console.log(`User ${socket.user.id} joined consultation room ${consultationId}`);
        } catch (error) {
            console.error('Error joining consultation room:', error);
        }
    }
    );

    socket.on('start_chat', async ({ doctorId }, callback) => {
        try {
            const patientId = socket.user.id;

            let consultation = await Consultation.findOne({
                where: {
                    patientId,
                    doctorId,
                },
            });

            if (!consultation) {
                consultation = await Consultation.create({
                    patientId,
                    doctorId,
                    type: 'text',
                    status: 'active',
                });
            }

            const consultationRoom = `consultation_${consultation.id}`;

            socket.join(consultationRoom);

            io.to(`user_${doctorId}`).emit('new_consultation_request', {
                consultation,
                patient: socket.user,
            });

            if (callback) callback({ success: true, consultationId: consultation.id });

        } catch (err) {
            console.error('start_chat error:', err);
            if (callback) callback({ success: false, error: 'Failed to start chat.' });
        }

    });

    // Real-time chat messages
    socket.on('send-message', async ({ consultationId, content }) => {
        try {
            const message = await Message.create({
                consultationId,
                senderId: socket.user.id,
                content,
            })

            const fullMessage = await Message.findByPk(message.id);
            const consultation = await Consultation.findByPk(consultationId);
            const recipientId = consultation.doctorId === socket.user.id ? consultation.patientId : consultation.doctorId;

            await sendNotification(recipientId, {
                type: 'message',
                title: 'New message in consultation',
                message: content
            });

            io.to(`consultation_${consultationId}`).emit('new-message', fullMessage);
        } catch (error) {
            console.error('❌ Failed to send message:', error);
            socket.emit('message-error', { error: 'Failed to send message.' });
        }
    });

    const cleanup = () => {
        socket.removeAllListeners();
        socket.leave(`user_${socket.user.id}`);
        activeSupportUsers.delete(socket.user.id);
    }

    // Handle disconnection
    socket.on('disconnect', () => {
        cleanup();
        console.log(`User ${socket.user.id} disconnected`);
    });
})

// Test database connection and sync models
async function initializeDatabase() {
    try {
        await sequelize.authenticate();
        logger.info('Database connection established successfully');

        // Sync models with database (alter: true for dev, remove for production)
        await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
        logger.info('Database synchronized');
    } catch (error) {
        logger.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}

// Normalize a port into a number, string, or false
function normalizePort(val) {
    const port = parseInt(val, 10);
    if (isNaN(port)) return val; // named pipe
    if (port >= 0) return port;
    return false;
}

// Event listener for HTTP server "error" event
function onError(error) {
    if (error.syscall !== 'listen') throw error;

    const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`;

    // Handle specific listen errors with friendly messages
    switch (error.code) {
        case 'EACCES':
            logger.error(`${bind} requires elevated privileges`);
            process.exit(1);
        case 'EADDRINUSE':
            logger.error(`${bind} is already in use`);
            process.exit(1);
        default:
            throw error;
    }
}

// Event listener for HTTP server "listening" event
function onListening() {
    const addr = server.address();
    const bind = typeof addr === 'string' ? `pipe ${addr}` : `port ${addr.port}`;
    logger.info(`Server listening on ${bind} in ${process.env.NODE_ENV || 'development'} mode`);
}

// Initialize database and start server
async function startServer() {
    await initializeDatabase();

    server.listen(port);
    server.on('error', onError);
    server.on('listening', onListening);
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Rejection:', err);
    // Close server and exit process
    server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception:', err);
    // Close server and exit process
    server.close(() => process.exit(1));
});

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received. Shutting down gracefully');
    io.close();
    server.close(() => {
        logger.info('Process terminated');
        sequelize.close();
    });
});

process.on('SIGINT', () => {
    logger.info('SIGINT received. Shutting down gracefully');
    io.close();
    server.close(() => {
        logger.info('Process terminated');
        sequelize.close();
    });
});

// Start the server
startServer();