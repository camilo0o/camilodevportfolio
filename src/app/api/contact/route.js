import nodemailer from "nodemailer";
import { CONTACT } from "../../data/portfolioData";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
    return Response.json(
      { message: "El mensaje es demasiado grande." },
      { status: 413 },
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "La solicitud no es válida." }, { status: 400 });
  }

  const senderEmail =
    typeof payload?.email === "string" ? payload.email.trim() : "";
  const subject =
    typeof payload?.subject === "string"
      ? payload.subject.replace(/[\r\n\x00-\x1f\x7f]/g, " ").trim()
      : "";
  const message =
    typeof payload?.message === "string" ? payload.message.trim() : "";

  if (
    senderEmail.length > 254 ||
    !EMAIL_PATTERN.test(senderEmail) ||
    !subject ||
    subject.length > 150 ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { message: "Revisá el correo, el asunto y el mensaje e intentá nuevamente." },
      { status: 400 },
    );
  }

  const account = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!account || !appPassword) {
    console.error("Contact email is not configured: Gmail credentials are missing.");
    return Response.json(
      { message: "El envío de mensajes no está configurado todavía." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: account, pass: appPassword },
  });

  try {
    await transporter.sendMail({
      from: account,
      to: CONTACT.email,
      replyTo: senderEmail,
      subject: `Portfolio: ${subject}`,
      text: message,
    });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return Response.json(
      { message: "No se pudo enviar el mensaje. Intentalo nuevamente más tarde." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Mensaje enviado correctamente." });
}
