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

    // join user to their personal room
    // socket.join(`user_${socket.user.id}`);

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
                message: content,
                relatedEntityId: consultationId,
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