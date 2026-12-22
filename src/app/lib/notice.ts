import { createTransport } from "nodemailer";

/** Emails to the society's staff. Everything a visitor typed is shown as plain text. */

const ORG = "Oromo Cultural Resettlement Services Society";

export type Row = [label: string, value: string, full?: boolean];
export interface Notice {
  to: string | undefined;
  subject: string;
  title: string;
  badge: string;
  /** Hex colour of the header. */
  color: string;
  footer: string;
  sections: { title?: string; rows: Row[] }[];
}

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => ENTITIES[c]);

const LINE = "border-bottom:1px solid #f3f4f6;";
const LABEL = `font-size:13px;color:#6b7280;font-weight:600;${LINE}`;
const VALUE = `font-size:14px;color:#111827;${LINE}`;

function row([label, value, full]: Row) {
  const text = escapeHtml(value || "N/A");
  return full
    ? `<tr><td colspan="2" style="padding:10px 16px;${LABEL}">${escapeHtml(label)}</td></tr>
       <tr><td colspan="2" style="padding:10px 16px 16px;${VALUE}white-space:pre-wrap;">${text}</td></tr>`
    : `<tr><td style="padding:10px 16px;width:40%;${LABEL}">${escapeHtml(label)}</td><td style="padding:10px 16px;${VALUE}">${text}</td></tr>`;
}

const heading = (title: string) =>
  `<tr><td colspan="2" style="padding:16px 16px 4px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9ca3af;">${escapeHtml(title)}</td></tr>`;

export function noticeHtml({ title, badge, color, footer, sections }: Omit<Notice, "to" | "subject">) {
  const rows = sections.map((s) => (s.title ? heading(s.title) : "") + s.rows.map(row).join("")).join("");
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:32px 0;"><tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.07);">
      <tr><td style="background:${color};padding:28px 32px;">
        <p style="margin:0;font-size:15px;color:#ffffff;font-weight:700;letter-spacing:0.5px;">${ORG}</p>
        <h1 style="margin:6px 0 0;font-size:22px;color:#ffffff;font-weight:700;">${escapeHtml(title)}</h1>
      </td></tr>
      <tr><td style="padding:16px 32px 0;">
        <span style="display:inline-block;background:${color}18;color:${color};font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px;letter-spacing:0.5px;">${escapeHtml(badge)}</span>
      </td></tr>
      <tr><td style="padding:16px 16px 8px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-radius:8px;overflow:hidden;border:1px solid #f3f4f6;">${rows}</table>
      </td></tr>
      <tr><td style="padding:20px 32px;text-align:center;border-top:1px solid #f3f4f6;">
        <p style="margin:0;font-size:12px;color:#9ca3af;">${escapeHtml(footer)}</p>
        <p style="margin:4px 0 0;font-size:12px;color:#9ca3af;">© ${new Date().getFullYear()} ${ORG}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

export async function sendNotice(notice: Notice): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error("SMTP_USER or SMTP_PASS is not set.");
  await createTransport({
    host: SMTP_HOST || "smtpout.secureserver.net",
    port: Number(SMTP_PORT) || 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  }).sendMail({
    from: SMTP_FROM || `"Oromo Cultural" <${SMTP_USER}>`,
    to: notice.to || SMTP_USER,
    subject: notice.subject,
    html: noticeHtml(notice),
  } as any);
}
