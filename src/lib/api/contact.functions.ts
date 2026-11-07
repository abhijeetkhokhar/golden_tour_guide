import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(1, "Message is required"),
});

const affiliateSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  note: z.string().min(1, "Note is required"),
});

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

// Create the Resend client lazily: `new Resend()` throws when the key is missing,
// so it must only be constructed after the key check.
function getResend(apiKey: string) {
  return new Resend(apiKey);
}

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    console.log("[Contact Form Submission Received]", {
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      submittedAt: new Date().toISOString(),
    });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY environment variable is not defined. Email dispatch skipped.");
      return { success: true, warning: "Email skipped: missing API Key" };
    }

    try {
      const response = await getResend(apiKey).emails.send({
        // Resend free tier sends FROM onboarding@resend.dev. 
        // Once your domain is verified, change this to: "Golden Tour Guide <info@goldentourguide.com>"
        from: "Golden Tour Guide Contact <onboarding@resend.dev>",
        to: ["hello@goldentourguide.com"],
        replyTo: data.email,
        subject: oneLine(`New Contact Message from ${data.name} ${data.lastName}`),
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.name)} ${escapeHtml(data.lastName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Submitted At:</strong> ${new Date().toLocaleString()}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
        `,
      });

      if (response.error) {
        console.error("Resend API Error:", response.error);
        throw new Error(response.error.message);
      }

      return { success: true };
    } catch (error) {
      console.error("Failed to send email via Resend:", error);
      throw new Error("Failed to process your request. Please try again.");
    }
  });

export const submitAffiliate = createServerFn({ method: "POST" })
  .validator(affiliateSchema)
  .handler(async ({ data }) => {
    console.log("[Affiliate Form Submission Received]", {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      submittedAt: new Date().toISOString(),
    });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY environment variable is not defined. Email dispatch skipped.");
      return { success: true, warning: "Email skipped: missing API Key" };
    }

    try {
      const response = await getResend(apiKey).emails.send({
        from: "Golden Tour Guide Affiliate <onboarding@resend.dev>",
        to: ["hello@goldentourguide.com"],
        replyTo: data.email,
        subject: oneLine(`New Affiliate Application from ${data.firstName} ${data.lastName}`),
        html: `
          <h2>New Affiliate Application</h2>
          <p><strong>First Name:</strong> ${escapeHtml(data.firstName)}</p>
          <p><strong>Last Name:</strong> ${escapeHtml(data.lastName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Phone:</strong> ${data.phone ? escapeHtml(data.phone) : "Not provided"}</p>
          <p><strong>Submitted At:</strong> ${new Date().toLocaleString()}</p>
          <hr />
          <p><strong>Note:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(data.note)}</p>
        `,
      });

      if (response.error) {
        console.error("Resend API Error:", response.error);
        throw new Error(response.error.message);
      }

      return { success: true };
    } catch (error) {
      console.error("Failed to send email via Resend:", error);
      throw new Error("Failed to process your application. Please try again.");
    }
  });
