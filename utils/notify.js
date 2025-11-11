// small abstraction to send email and sms. Fill in providers.
const nodemailer = require("nodemailer");
// const twilio = require('twilio');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

module.exports = {
  async sendEmail({ to, subject, text, html }) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
    });
  },
  async sendSMS({ to, body }) {
    // TODO: integrate Twilio or MSG91
    // const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);
    // await client.messages.create({ from: process.env.TWILIO_FROM, to, body });
    console.log("sendSMS placeholder", to, body);
  },
  async sendCredentials({ email, phone, userId, password }) {
    const text = `Welcome to Steel Temple Gyms! Your login: ${email} | password: ${password} | userId: ${userId}`;
    await module.exports.sendEmail({
      to: email,
      subject: "Your Steel Temple Gym account",
      text,
    });
    if (phone) await module.exports.sendSMS({ to: phone, body: text });
  },
};
