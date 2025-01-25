import nodemailer from "nodemailer";
import dotenv from "dotenv"

dotenv.config()
const transport = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com', // Brevo SMTP relay
    port: 587, // Use port 587 for secure connections
    secure: false, // Use false for TLS, true for SSL
    auth: {
        user: process.env.SMTP_USER, // Corrected variable name
        pass: process.env.SMTP_PASS, // Corrected variable name
    },
});

// Log environment variables to ensure they are loaded correctly
console.log("SMTP_USER:", process.env.SMTP_USER);
console.log("SMTP_PASS:", process.env.SMTP_PASS);
console.log("SMTP_PASS:", process.env.JWT_SECRET);

export default transport;
