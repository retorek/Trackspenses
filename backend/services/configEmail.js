// FUTURE FEATURE: email notifications (e.g. a welcome email at sign-up).
// Not used by the application yet; kept for a later version.
const nodemailer = require('nodemailer');
const dotenv = require("dotenv");
dotenv.config();

// Configuration du transporteur SMTP
const transporter = nodemailer.createTransport({
  host: "smtp-relay.sendinblue.com", // Serveur SMTP de Sendinblue
  port: 587, // Port SMTP
  secure: false, // `false` pour le port 587
  auth: {
    user: process.env.EMAIL_USER, // Votre e-mail sur Sendinblue
    pass: process.env.EMAIL_PASS, // Votre mot de passe sur Sendinblue
  },
});

module.exports = transporter;
