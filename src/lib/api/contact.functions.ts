import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Resend } from "resend";

/*
 * Form submissions are emailed through Resend (https://resend.com).
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     required — your Resend API key (starts with "re_")
 *   RESEND_FROM_EMAIL  optional — sender, e.g. "Golden Tour Guide <info@goldentourguide.com>".
 *                      Must be on a domain verified in Resend. Until then the default
 *                      onboarding@resend.dev only delivers to your Resend account's own email.
 *   CONTACT_TO_EMAIL   optional — where submissions are delivered (default hello@goldentourguide.com)
 */
const DEFAULT_FROM = "Golden Tour Guide <onboarding@resend.dev>";
const DEFAULT_TO = "hello@goldentourguide.com";

export type FormResult = { ok: true } | { ok: false; error: string };

const GENERIC_ERROR =
  "Sorry, we couldn't send your message right now. Please try again or email us at hello@goldentourguide.com.";

const text = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} is too long`);

const contactSchema = z.object({
  name: text("First name", 100),
  lastName: text("Last name", 100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  message: text("Message", 5000),
  // Honeypot: hidden field that real visitors never fill in.
  website: z.string().optional(),
});

const affiliateSchema = z.object({
  firstName: text("First name", 100),
  lastName: text("Last name", 100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().max(50).optional(),
  note: text("Note", 5000),
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type AffiliateInput = z.infer<typeof affiliateSchema>;

// Escape user input before inserting it into email HTML.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Strip line breaks so user input can't break the subject header.
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top;"><strong>${label}</strong></td><td style="padding:6px 0;">${value}</td></tr>`;
}

function emailLayout(title: string, rows: string, bodyLabel: string, body: string) {
  return `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#222;max-width:600px;">
      <h2 style="margin:0 0 16px;color:#b8860b;">${title}</h2>
      <table style="border-collapse:collapse;">${rows}</table>
      <hr style="border:none;border-top:1px solid #ddd;margin:20px 0;" />
      <p style="margin:0 0 8px;"><strong>${bodyLabel}</strong></p>
      <p style="margin:0;white-space:pre-wrap;">${body}</p>
      <p style="margin:24px 0 0;font-size:12px;color:#888;">Sent from the goldentourguide.com website. Reply to this email to answer the sender directly.</p>
    </div>`;
}

async function sendEmail(opts: {
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}): Promise<FormResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[forms] RESEND_API_KEY is not set — cannot send email.");
    return { ok: false, error: GENERIC_ERROR };
  }

  try {
    // Created per request: `new Resend()` throws when the key is missing.
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || DEFAULT_FROM,
      to: [process.env.CONTACT_TO_EMAIL || DEFAULT_TO],
      replyTo: opts.replyTo,
      subject: oneLine(opts.subject),
      html: opts.html,
      text: opts.text,
    });

    if (error) {
      console.error("[forms] Resend API error:", error);
      return { ok: false, error: GENERIC_ERROR };
    }
    return { ok: true };
  } catch (err) {
    console.error("[forms] Failed to send email via Resend:", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }): Promise<FormResult> => {
    if (data.website) return { ok: true }; // bot — pretend success, send nothing

    const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Europe/Madrid" });
    console.log("[forms] Contact submission", { email: data.email, submittedAt });

    return sendEmail({
      subject: `New Contact Message from ${data.name} ${data.lastName}`,
      replyTo: data.email,
      html: emailLayout(
        "New Contact Form Submission",
        row("Name", `${escapeHtml(data.name)} ${escapeHtml(data.lastName)}`) +
          row("Email", escapeHtml(data.email)) +
          row("Submitted", `${submittedAt} (Madrid)`),
        "Message",
        escapeHtml(data.message),
      ),
      text: `New Contact Form Submission\n\nName: ${data.name} ${data.lastName}\nEmail: ${data.email}\nSubmitted: ${submittedAt} (Madrid)\n\nMessage:\n${data.message}`,
    });
  });

export const submitAffiliate = createServerFn({ method: "POST" })
  .validator(affiliateSchema)
  .handler(async ({ data }): Promise<FormResult> => {
    if (data.website) return { ok: true };

    const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Europe/Madrid" });
    console.log("[forms] Affiliate submission", { email: data.email, submittedAt });

    return sendEmail({
      subject: `New Affiliate Application from ${data.firstName} ${data.lastName}`,
      replyTo: data.email,
      html: emailLayout(
        "New Affiliate Application",
        row("First name", escapeHtml(data.firstName)) +
          row("Last name", escapeHtml(data.lastName)) +
          row("Email", escapeHtml(data.email)) +
          row("Phone", data.phone ? escapeHtml(data.phone) : "Not provided") +
          row("Submitted", `${submittedAt} (Madrid)`),
        "Note",
        escapeHtml(data.note),
      ),
      text: `New Affiliate Application\n\nFirst name: ${data.firstName}\nLast name: ${data.lastName}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nSubmitted: ${submittedAt} (Madrid)\n\nNote:\n${data.note}`,
    });
  });
