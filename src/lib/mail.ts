import { company } from "@/lib/company";
import type { Inquiry } from "@/lib/inquiries";

export function mailboxReady() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function inquiryInbox() {
  return process.env.INQUIRY_TO || company.email;
}

export async function sendInquiryMail(inquiry: Inquiry) {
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
