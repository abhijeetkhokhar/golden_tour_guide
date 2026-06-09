import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(1, "Message is required"),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    // TODO: Wire up to a real email service (Resend, SendGrid, Formspree, etc.)
    // For now, log the submission server-side so nothing is silently lost.
    console.log("[Contact Form Submission]", {
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      message: data.message,
      submittedAt: new Date().toISOString(),
    });

    return { success: true };
  });
