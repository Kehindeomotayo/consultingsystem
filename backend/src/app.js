const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const consultationRoutes = require('./routes/consultations');
const notificationRoutes = require('./routes/notifications');
const path = require('path');
// const { cleanupMiddleware } = require('./middleware/cleanup');

require('./models/index');

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
// app.use(cleanupMiddleware);
app.use('/avatars', express.static(path.join(__dirname, 'uploads/avatars')))

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/consultations', consultationRoutes);
app.use('/api/notifications', notificationRoutes)

module.exports = app;