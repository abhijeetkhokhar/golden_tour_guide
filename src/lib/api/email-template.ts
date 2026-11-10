// Branded HTML email for website form notifications.
// Table-based with inline styles so it renders consistently in Gmail, Outlook and Apple Mail.

const NAVY = "#0E1B33";
const GOLD = "#C9A227";
const INK = "#1F2937";
const MUTED = "#6B7280";
const LINE = "#E5E7EB";
const BG = "#F3F4F6";
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type EmailField = { label: string; value: string; href?: string };

export type NotificationEmail = {
  /** Small label above the heading, e.g. "Contact form". */
  badge: string;
  /** Main heading, e.g. "New message from Maria Garcia". */
  heading: string;
  /** One-line intro under the heading. */
  intro: string;
  fields: EmailField[];
  bodyLabel: string;
  body: string;
  replyName: string;
  replyEmail: string;
  replySubject: string;
};

function fieldRow({ label, value, href }: EmailField, last: boolean) {
  const v = escapeHtml(value);
  const content = href
    ? `<a href="${escapeHtml(href)}" style="color:${NAVY};text-decoration:underline;">${v}</a>`
    : v;
  const border = last ? "" : `border-bottom:1px solid ${LINE};`;
  return `
          <tr>
            <td width="130" valign="top" style="padding:12px 0;${border}font-family:${FONT};font-size:13px;color:${MUTED};text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(label)}</td>
            <td valign="top" style="padding:12px 0;${border}font-family:${FONT};font-size:15px;color:${INK};font-weight:600;word-break:break-word;">${content}</td>
          </tr>`;
}

export function renderNotificationEmail(e: NotificationEmail): string {
  const preheader = escapeHtml(e.body.replace(/\s+/g, " ").slice(0, 110));
  const firstName = escapeHtml(e.replyName.split(" ")[0] || e.replyName);
  const mailto = `mailto:${encodeURIComponent(e.replyEmail)}?subject=${encodeURIComponent(e.replySubject)}`;
  const rows = e.fields.map((f, i) => fieldRow(f, i === e.fields.length - 1)).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(e.heading)}</title>
</head>
<body style="margin:0;padding:0;background:${BG};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BG};">${preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BG};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid ${LINE};">

          <!-- Header -->
          <tr>
            <td style="background:${NAVY};padding:28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:Georgia, 'Times New Roman', serif;font-size:22px;font-weight:bold;color:${GOLD};letter-spacing:0.04em;">Golden Tour Guide</td>
                  <td align="right" style="font-family:${FONT};font-size:12px;color:#CBD5E1;">Barcelona &middot; Madrid</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="height:4px;line-height:4px;font-size:0;background:${GOLD};">&nbsp;</td></tr>

          <!-- Title -->
          <tr>
            <td style="padding:32px 32px 8px;">
              <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#FBF5E3;color:#8A6D12;font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">${escapeHtml(e.badge)}</span>
              <h1 style="margin:16px 0 8px;font-family:${FONT};font-size:24px;line-height:1.3;color:${INK};">${escapeHtml(e.heading)}</h1>
              <p style="margin:0;font-family:${FONT};font-size:15px;line-height:1.6;color:${MUTED};">${escapeHtml(e.intro)}</p>
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:20px 32px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${LINE};border-bottom:1px solid ${LINE};">${rows}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:24px 32px 8px;">
              <p style="margin:0 0 10px;font-family:${FONT};font-size:13px;color:${MUTED};text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(e.bodyLabel)}</p>
              <div style="background:#F9FAFB;border-left:4px solid ${GOLD};border-radius:6px;padding:16px 18px;font-family:${FONT};font-size:15px;line-height:1.65;color:${INK};white-space:pre-wrap;">${escapeHtml(e.body)}</div>
            </td>
          </tr>

          <!-- Button -->
          <tr>
            <td style="padding:24px 32px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-radius:999px;background:${NAVY};">
                    <a href="${mailto}" style="display:inline-block;padding:13px 28px;font-family:${FONT};font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:999px;">Reply to ${firstName} &rarr;</a>
                  </td>
                </tr>
              </table>
              <p style="margin:14px 0 0;font-family:${FONT};font-size:13px;color:${MUTED};">Or just hit <strong>Reply</strong> — your answer goes straight to ${escapeHtml(e.replyEmail)}.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F9FAFB;border-top:1px solid ${LINE};padding:20px 32px;font-family:${FONT};font-size:12px;line-height:1.6;color:${MUTED};">
              <strong style="color:${INK};">Golden Tour Guide S.L</strong> &middot; Calle Rossello 132, 3-1, 08036 Barcelona, Spain<br />
              hello@goldentourguide.com &middot; +34 623 414 709<br />
              This notification was sent automatically from the form on goldentourguide.com.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Plain-text version for email clients that don't show HTML. */
export function renderNotificationText(e: NotificationEmail): string {
  const lines = e.fields.map((f) => `${f.label}: ${f.value}`).join("\n");
  return `GOLDEN TOUR GUIDE — ${e.badge}\n\n${e.heading}\n${e.intro}\n\n${lines}\n\n${e.bodyLabel}:\n${e.body}\n\nReply to this email to answer ${e.replyName} directly.\n\n—\nGolden Tour Guide S.L · Calle Rossello 132, 3-1, 08036 Barcelona, Spain`;
}
