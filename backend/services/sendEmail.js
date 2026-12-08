// FUTURE FEATURE: email notifications (e.g. a welcome email at sign-up).
// Not used by the application yet; kept for a later version.
const transporter = require('./configEmail');
const dotenv = require("dotenv");
dotenv.config();

const sendEmail = async (to, subject, text) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER, // Sender address
      to,                          // Receiver's email
      subject,                     // Subject line
      text,                        // Plain text body
      // Optionally, add HTML content
      // html: '<p>This is an <strong>HTML</strong> email</p>'
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);
    console.log('To: ', to)
    return { success: true, info };
  } catch (error) {
    console.error('Error sending email:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = sendEmail;
