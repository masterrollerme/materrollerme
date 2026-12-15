import { Resend } from "resend";
import { company } from "@/lib/company";
import type { Inquiry } from "@/lib/inquiries";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function mailboxReady() {
  return Boolean(process.env.RESEND_API_KEY || (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS));
}

export function inquiryInbox() {
  return company.email;
}

export async function sendInquiryMail(inquiry: Inquiry) {
  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const lines = [
      `Name: ${inquiry.name}`,
      `Company: ${inquiry.company || "-"}`,
      `Phone: ${inquiry.phone}`,
      `Email: ${inquiry.email || "-"}`,
      `Cylinder: ${inquiry.product || "-"}`,
      `Page: ${inquiry.page || "-"}`,
      "",
      inquiry.message,
    ];
    const html = `<p>${lines.map((line) => escapeHtml(line)).join("<br>")}</p>`;
    const from = process.env.RESEND_FROM || "onboarding@resend.dev";
    const sendTo = async (to: string) =>
      resend.emails.send({
        from,
        to,
        replyTo: inquiry.email || undefined,
        subject: `Cylinder enquiry from ${inquiry.name}`,
        html,
      });

    let { error } = await sendTo(inquiryInbox());
    const allowed = error?.message.match(/\(([^)]+@[^)]+)\)/)?.[1];
    if (error && allowed && allowed !== inquiryInbox()) {
      ({ error } = await sendTo(allowed));
    }
    if (error) throw new Error(error.message);
    return true;
  }

  if (!mailboxReady()) return false;
  const nodemailer = await import("nodemailer");
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  const lines = [
    `Name: ${inquiry.name}`,
    `Company: ${inquiry.company || "-"}`,
    `Phone: ${inquiry.phone}`,
    `Email: ${inquiry.email || "-"}`,
    `Cylinder: ${inquiry.product || "-"}`,
    `Page: ${inquiry.page || "-"}`,
    "",
    inquiry.message,
  ];
  await transport.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: inquiryInbox(),
    replyTo: inquiry.email || undefined,
    subject: `Cylinder enquiry from ${inquiry.name}`,
    text: lines.join("\n"),
  });
  return true;
}
