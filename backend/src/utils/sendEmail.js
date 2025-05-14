const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const handlebars = require('handlebars');

// Create a transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVICE,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
    },
});

const sendEmail = async ({ email, subject, template, variables }) => {

    try {
        const filePath = path.join(__dirname, `../templates/${template}.html`);
        const source = fs.readFileSync(filePath, 'utf-8');
        const compiledTemplate = handlebars.compile(source);

        await transporter.sendMail({
            from: `"Consultation System Health App" <${process.env.EMAIL_USERNAME}>`,
            to: email,
            subject: subject,
            html: compiledTemplate(variables),
        });
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}

module.exports = sendEmail;