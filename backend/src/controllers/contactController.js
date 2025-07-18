const nodemailer = require('nodemailer');

// Load environment variables
const EMAIL_USER = process.env.EMAIL_USERNAME;
const EMAIL_PASS = process.env.EMAIL_PASSWORD;
const EMAIL_RECEIVER = process.env.EMAIL_RECEIVER;
const EMAIL_SERVICE = process.env.EMAIL_SERVICE;
const EMAIL_PORT = process.env.EMAIL_PORT;

exports.submitContactForm = async (req, res) => {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {

        const transporter = nodemailer.createTransport({
            host: EMAIL_SERVICE,
            port: EMAIL_PORT,
            secure: true,
            auth: {
                user: EMAIL_USER,
                pass: EMAIL_PASS,
            },
        });

        // Send the email
        const formattedHtml = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
    }

    .container {
      max-width: 600px;
      margin: 40px auto;
      padding: 40px;
      background: white;
      border-radius: 24px;
      border: 1px solid #e2e8f0;
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
    }

    .title {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 16px;
      color: #3b82f6;
    }

    .subtitle {
      color: #64748b;
      font-size: 16px;
      margin: 0 auto;
      max-width: 400px;
    }

    .message-box {
      background: #f8fafc;
      border-radius: 16px;
      padding: 32px;
      margin: 32px 0;
      font-size: 15px;
      color: #334155;
      border: 1px solid #e2e8f0;
    }

    .footer {
      text-align: center;
      font-size: 14px;
      color: #64748b;
      margin-top: 40px;
      padding: 32px;
      border-top: 1px solid #e2e8f0;
    }

    .info {
      margin-top: 20px;
      font-size: 14px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 class="title">New Contact Message</h2>
      <p class="subtitle">You have received a new message via the contact form</p>
    </div>

    <div class="message-box">
      <p><strong>From:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    </div>

    <div class="info">
      This is an automated email generated from your website's contact form.
    </div>

    <div class="footer">
      <p>Please reply directly to this email if a response is required.</p>
    </div>
  </div>
</body>
</html>
    `;

        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: EMAIL_RECEIVER,
            subject: `New Contact Message from ${name}`,
            html: formattedHtml,
        });

        res.status(200).json({ message: 'Message sent successfully.' });
    } catch (error) {
        console.error('Email sending failed:', error);
        res.status(500).json({ message: 'Failed to send message.' });
    }
};
