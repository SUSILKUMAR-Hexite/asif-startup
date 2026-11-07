import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { siteConfig } from "@/config/site";

/**
 * Email delivery via SMTP (works with Google Workspace, Microsoft 365,
 * Amazon SES, Brevo, Postmark SMTP, …). When SMTP_HOST is not configured,
 * messages are written to the server log instead so development and
 * staging still work end to end.
 */

let transporter: Transporter | null = null;

function getTransporter() {
  if (!process.env.SMTP_HOST) return null;
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transporter;
}

export type Recipient =
  | "ASIF_TEAM_EMAIL"
  | "INCUBATION_MANAGER_EMAIL"
  | "MENTOR_COORDINATOR_EMAIL"
  | "PARTNERSHIPS_EMAIL"
  | "EVENT_ORGANISER_EMAIL"
  | "GENERAL_INBOX_EMAIL"
  | "MAILING_LIST_EMAIL";

/** Resolve a routed recipient; falls back to the general inbox, then the ASIF team. */
export function recipient(key: Recipient): string[] {
  const raw = process.env[key] || process.env.GENERAL_INBOX_EMAIL || process.env.ASIF_TEAM_EMAIL || "";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

type Mail = {
  to: string[] | string;
  subject: string;
  heading: string;
  intro: string;
  rows?: [string, string][];
  replyTo?: string;
  footer?: string;
};

export async function sendMail(mail: Mail) {
  const to = Array.isArray(mail.to) ? mail.to : [mail.to];
  const html = renderHtml(mail);
  const text = renderText(mail);
  const t = getTransporter();

  if (!t || to.length === 0) {
    console.info(
      `\n[mail:${t ? "no-recipient" : "console"}] To: ${to.join(", ") || "(not configured)"}\nSubject: ${mail.subject}\n${text}\n`,
    );
    return { delivered: false };
  }

  await t.sendMail({
    from: process.env.MAIL_FROM || `${siteConfig.shortName} <no-reply@localhost>`,
    to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    html,
    text,
  });
  return { delivered: true };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function renderText({ heading, intro, rows = [], footer }: Mail) {
  return [heading, "", intro, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", footer ?? `— ${siteConfig.name}`].join("\n");
}

function renderHtml({ heading, intro, rows = [], footer }: Mail) {
  const rowHtml = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#66718d;font-size:13px;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 12px;color:#0b1b3f;font-size:14px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f7f8fc;font-family:Inter,Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e4e8f1">
<tr><td style="height:4px;background:linear-gradient(90deg,#7b2ff7,#e5307a,#ff8a00)"></td></tr>
<tr><td style="padding:28px 28px 8px"><p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c21d63;font-weight:600">${esc(siteConfig.shortName)}</p>
<h1 style="margin:8px 0 0;font-size:22px;color:#0b1b3f">${esc(heading)}</h1>
<p style="margin:12px 0 0;font-size:15px;line-height:1.6;color:#4a5675">${esc(intro)}</p></td></tr>
${rows.length ? `<tr><td style="padding:16px 16px 8px"><table role="presentation" width="100%" style="border-collapse:collapse;background:#f7f8fc;border-radius:12px">${rowHtml}</table></td></tr>` : ""}
<tr><td style="padding:20px 28px 28px;font-size:13px;color:#66718d">${esc(footer ?? `${siteConfig.name} · ${siteConfig.tagline}`)}</td></tr>
</table></td></tr></table></body></html>`;
}
