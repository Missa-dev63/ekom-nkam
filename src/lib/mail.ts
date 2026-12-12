import nodemailer from "nodemailer";
import type { ContactInput } from "@/data/contact";

export function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD &&
      process.env.CONTACT_EMAIL,
  );
}

export async function sendContactEmail(data: ContactInput) {
  if (!isSmtpConfigured()) {
    return { sent: false as const, reason: "smtp_missing" as const };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const to = process.env.CONTACT_EMAIL!;
  const subject = `[Ekom-Nkam] Demande de visite — ${data.name}`;
  const text = [
    `Nom : ${data.name}`,
    `Téléphone / WhatsApp : ${data.phone}`,
    `E-mail : ${data.email}`,
    `Date souhaitée : ${data.date}`,
    `Nombre de personnes : ${data.people}`,
    `Expérience : ${data.experience}`,
    "",
    "Message :",
    data.message,
  ].join("\n");

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    replyTo: data.email,
    subject,
    text,
  });

  return { sent: true as const };
}
