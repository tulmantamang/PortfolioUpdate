import nodemailer from 'nodemailer';

function getTransporter() {
  const port = Number(process.env.MAIL_PORT) || 587;
  const secure = port === 465;

  return nodemailer.createTransport({
    host: process.env.MAIL_HOST || 'smtp.gmail.com',
    port,
    secure,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASSWORD,
    },
  });
}

export default {
  sendMail: async (mailOptions: nodemailer.SendMailOptions) => {
    const transporter = getTransporter();
    const fromAddress =
      process.env.MAIL_FROM || process.env.MAIL_USER || 'tulmantamang9@gmail.com';

    return transporter.sendMail({
      from: fromAddress,
      ...mailOptions,
    });
  },
};
