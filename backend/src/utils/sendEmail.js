const nodemailer = require('nodemailer');

async function sendEmail(email, subject, html) {
    // Create a transporter
    const transporter = nodemailer.createTransport({
        host: 'mail.supremecluster.com',
        port: 465,
        secure: true, // or your email service
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    // Send mail
    await transporter.sendMail({
        from: process.env.EMAIL_USERNAME,
        to: email,
        subject: subject,
        html: html
    });
}

module.exports = sendEmail;