import nodemailer from "nodemailer";

let transporter = null;

function getTransporter() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: 587,
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendMail({ to, subject, text }) {
  const t = getTransporter();
  if (!t) {
    console.log(`=== EMAIL (SMTP not configured) ===\nTo: ${to}\nSubject: ${subject}\n${text}\n====================================`);
    return;
  }
  await t.sendMail({ from: process.env.SMTP_USER, to, subject, text });
}
