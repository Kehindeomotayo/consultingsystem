const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientsRoutes = require('./routes/patientsRoutes');
const consultationRoutes = require('./routes/consultations');
const generalconsultationRoutes = require('./routes/generalConsultations');
const consultationAssignRoutes = require('./routes/consultationAssignRoutes');
const appointmentBookingRoutes = require('./routes/appointmentBookingRoutes');
const notificationRoutes = require('./routes/notifications');
const adminRoutes = require('./routes/adminRoutes');
const supportRoutes = require('./routes/supportRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');
const pharmacyRoutes = require('./routes/pharmacyRoutes');
const updatepatientnotesRoutes = require('./routes/updatepatientnotesRoutes');
const LabTestRoutes = require('./routes/labTestRoutes'); 
const LabTestUpdateRoutes = require('./routes/labTestUpdateRoutes'); 
const LabTestFetchRoutes = require('./routes/labTestFetchRoutes');
const LabRoutes = require('./routes/labRoutes');
const changestatusRoutes = require('./routes/changestatusRoutes');
const availabilityRoutes = require('./routes/availabilityRoutes');
const referRoutes = require('./routes/referRoutes');
const forumRoutes = require('./routes/forumRoutes');
const calloutRoutes = require('./routes/calloutRoutes');
const subscribeRoutes = require('./routes/subscribeRoutes');
const paypalRoutes = require('./routes/paypalRoutes');
const paystackRoutes = require('./routes/paystackRoutes');
const flutterwaveRoutes = require('./routes/flutterwaveRoutes');
const remitaRoutes = require('./routes/remitaRoutes');
const pagaRoutes = require('./routes/pagaRoutes');
const verifyPaymentRoutes = require('./routes/verifyPaymentRoutes');
const contactRoutes = require('./routes/contactRoutes');
const path = require('path');
const { cookie } = require('express-validator');
// const { cleanupMiddleware } = require('./middleware/cleanup');

require('./models/index');

const app = express();

const corsOptions = {
    origin: [
        process.env.FRONTEND_URL,
        'http://localhost:3000' // For local development
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // If using cookies/sessions
    optionsSuccessStatus: 200 // Legacy browsers
};

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500 // limit each IP to 100 requests per windowMs
});

app.use(cors(corsOptions));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
// app.use(cleanupMiddleware);

// Health Check Endpoint (for AWS ELB, ECS, etc.)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
    setHeaders: (res) => {
        res.setHeader('Access-Control-Allow-Origin', process.env.FRONTEND_URL);
        res.setHeader('Access-Control-Allow-Methods', 'GET');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
}));

console.log('Static files served from:', path.join(__dirname, 'uploads'));

app.use('/api', limiter);
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientsRoutes);
app.use('/api/consultations', consultationRoutes);
app.use('/api/generalconsultations', generalconsultationRoutes);
app.use('/api/consultationassign', consultationAssignRoutes);
app.use('/api/appointmentbooking', appointmentBookingRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api/updatepatientnotes', updatepatientnotesRoutes);
app.use('/api/labs', LabRoutes);
app.use('/api/lab-tests', LabTestRoutes);
app.use('/api/lab-tests/lab', LabTestFetchRoutes);
app.use('/api/lab-tests/update', LabTestUpdateRoutes);
app.use('/api/changestatus', changestatusRoutes);
app.use('/api/lab-tests/stats', LabTestRoutes);
app.use('/api/consultations/stats/patient', consultationRoutes);
app.use('/api/consultations/stats/doctor', consultationRoutes);
app.use('/api/consultations/availability',availabilityRoutes);
app.use('/api/refer', referRoutes);
app.use('/api/forum', forumRoutes);
app.use('/api/callouts', calloutRoutes);
app.use('/api/subscribe', subscribeRoutes);
app.use('/api/payment/paypal', paypalRoutes);
app.use('/api/payment/paystack', paystackRoutes);
app.use('/api/payment/flutterwave', flutterwaveRoutes);
app.use('/api/payment/remita', remitaRoutes);
app.use('/api/payment/paga', pagaRoutes);
app.use('/api/verify-payment', verifyPaymentRoutes);
app.use('/api/contact', contactRoutes);
module.exports = app;