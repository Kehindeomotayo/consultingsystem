require('dotenv').config();
const jwt = require('jsonwebtoken');
const http = require('http');
const socketIO = require('socket.io');
const app = require('./app');
const { sequelize } = require('./config/database');
const logger = require('./utils/logger');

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
    }
});

// socket authentication middleware
io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication error'));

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
    socket.join(`user_${socket.user.id}`);

    // join consulttion rooms if needed
    if (socket.user.role === 'doctor') {
        socket.join('doctors_room');
    }

    socket.on('consultation_request', async (data) => {
        console.log('I am here')
        // const consultation = await createConsultation(data);

        // // Notify specific doctor
        // io.to(`user_${data.doctorId}`).emit('new_consultation_request', {
        //     consultation,
        //     patient: socket.user
        // });
    });

    // Real-time chat messages
    socket.on('send_message', async ({ consultationId, content }) => {
        console.log(content)
        // const message = await saveMessage(consultationId, content, socket.user.id);

        // Broadcast to all participants in this consultation
        // io.to(`consultation_${consultationId}`).emit('new_message', message);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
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
    server.close(() => {
        logger.info('Process terminated');
        sequelize.close();
    });
});

process.on('SIGINT', () => {
    logger.info('SIGINT received. Shutting down gracefully');
    server.close(() => {
        logger.info('Process terminated');
        sequelize.close();
    });
});

// Start the server
startServer();