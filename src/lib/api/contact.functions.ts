import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Resend } from "resend";
import {
  renderNotificationEmail,
  renderNotificationText,
  type NotificationEmail,
} from "./email-template";

/*
 * Form submissions are emailed through Resend (https://resend.com).
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     required — your Resend API key (starts with "re_")
 *   RESEND_FROM_EMAIL  optional — sender (default "Golden Tour Guide <info@goldentourguide.com>").
 *                      Must be on a domain verified in Resend (goldentourguide.com is verified).
 *   CONTACT_TO_EMAIL   optional — where submissions are delivered (default hello@goldentourguide.com)
 */
const DEFAULT_FROM = "Golden Tour Guide <info@goldentourguide.com>";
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
  // Which form sent it: the contact page or the "Report an Issue" page.
  topic: z.enum(["contact", "issue"]).optional(),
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

// Strip line breaks so user input can't break the subject header.
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function madridTime(): string {
  return new Date().toLocaleString("en-GB", {
    timeZone: "Europe/Madrid",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function sendEmail(subject: string, email: NotificationEmail): Promise<FormResult> {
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
      replyTo: email.replyEmail,
      subject: oneLine(subject),
      html: renderNotificationEmail(email),
      text: renderNotificationText(email),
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

    const name = `${data.name} ${data.lastName}`;
    const submitted = madridTime();
    const isIssue = data.topic === "issue";
    console.log("[forms] Contact submission", { email: data.email, submitted, topic: data.topic });

    return sendEmail(isIssue ? `Issue reported by ${name}` : `New enquiry from ${name}`, {
      badge: isIssue ? "Issue report" : "Website enquiry",
      heading: isIssue ? `${name} reported an issue` : `New message from ${name}`,
      intro: isIssue
        ? "A customer submitted the Report an Issue form on goldentourguide.com."
        : "Someone has contacted you through the contact form on goldentourguide.com.",
      fields: [
        { label: "Name", value: name },
        { label: "Email", value: data.email, href: `mailto:${data.email}` },
        { label: "Received", value: `${submitted} (Madrid time)` },
      ],
      bodyLabel: "Message",
      body: data.message,
      replyName: name,
      replyEmail: data.email,
      replySubject: isIssue
        ? "Re: Your issue report to Golden Tour Guide"
        : "Re: Your enquiry to Golden Tour Guide",
    });
  });

export const submitAffiliate = createServerFn({ method: "POST" })
  .validator(affiliateSchema)
  .handler(async ({ data }): Promise<FormResult> => {
    if (data.website) return { ok: true };

    const name = `${data.firstName} ${data.lastName}`;
    const submitted = madridTime();
    console.log("[forms] Affiliate submission", { email: data.email, submitted });

    return sendEmail(`New affiliate application from ${name}`, {
      badge: "Affiliate application",
      heading: `${name} wants to join the affiliate program`,
      intro: "A new application for the 20% commission affiliate program was submitted on goldentourguide.com.",
      fields: [
        { label: "Name", value: name },
        { label: "Email", value: data.email, href: `mailto:${data.email}` },
        {
          label: "Phone",
          value: data.phone || "Not provided",
          href: data.phone ? `tel:${data.phone.replace(/[^+\d]/g, "")}` : undefined,
        },
        { label: "Received", value: `${submitted} (Madrid time)` },
      ],
      bodyLabel: "About them & their audience",
      body: data.note,
      replyName: name,
      replyEmail: data.email,
      replySubject: "Re: Your Golden Tour Guide affiliate application",
    });
  });
