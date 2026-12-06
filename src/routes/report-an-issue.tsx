import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ContactChannels } from "@/components/ContactChannels";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { submitContact } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/report-an-issue")({
  head: () => ({
    ...pageHead({
      path: "/report-an-issue",
      breadcrumb: "Report an Issue",
      title: "Report an Issue - Golden Tour Guide",
      description:
        "Easily report an issue or concern through our online form. Whether it’s a technical problem, service error, or customer feedback.",
    }),
  }),
  component: ReportIssuePage,
});

function ReportIssuePage() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    try {
      const result = await submitContact({
        data: {
          name: String(formData.get("name") ?? ""),
          lastName: String(formData.get("lastName") ?? ""),
          email: String(formData.get("email") ?? ""),
          message: String(formData.get("message") ?? ""),
          website: String(formData.get("website") ?? ""),
          topic: "issue",
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(
        "Thank you — your report has been sent. We'll get back to you once our investigation is complete.",
      );
      form.reset();
    } catch {
      toast.error(
        "Something went wrong. Please try again or email us directly.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />

      {/* HEADER */}
      <section className="pt-8 pb-8 md:pt-12 md:pb-10">
        <div className="page-container">
          <Reveal>
            <h1 className="text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">
              Report an Issue
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>Dear Customer,</p>
              <p>
                If you experience any issues during your visit—whether related
                to the tour guide, meeting point, refund, headset, or anything
                else—please report it to us so we can investigate and resolve
                the matter.
              </p>
              <p>
                You can send us an email using the address provided below or
                fill out the form. We will get back to you as soon as our
                investigation is complete, providing a clear explanation of the
                outcome.
              </p>
              <p>
                Your feedback is important to us. It helps us improve our
                service and ensure that every customer enjoys a smooth and
                worry-free experience.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FORM | CHANNELS */}
      <section className="pb-16 md:pb-20">
        <div className="page-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-2xl">Send us a message</h2>
              <form onSubmit={handleSubmit} className="relative mt-6 space-y-5">
                {/* Honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name-input" className="field-label">
                      First Name
                    </label>
                    <input
                      id="name-input"
                      name="name"
                      maxLength={100}
                      required
                      type="text"
                      autoComplete="given-name"
                      className="field-input"
                      placeholder="e.g. Maria"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastname-input" className="field-label">
                      Last Name
                    </label>
                    <input
                      id="lastname-input"
                      name="lastName"
                      maxLength={100}
                      required
                      type="text"
                      autoComplete="family-name"
                      className="field-input"
                      placeholder="e.g. Garcia"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email-input" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="email-input"
                    name="email"
                    maxLength={200}
                    required
                    type="email"
                    autoComplete="email"
                    className="field-input"
                    placeholder="e.g. maria@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message-input" className="field-label">
                    What happened?
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    maxLength={5000}
                    required
                    rows={5}
                    className="field-input"
                    placeholder="Tell us which tour and date, and describe the issue (guide, meeting point, refund, headset…)"
                  />
                </div>
                <button type="submit" disabled={sending} className="btn btn-primary btn-lg w-full sm:w-auto">
                  <Send className="size-4" aria-hidden />
                  {sending ? "Sending message…" : "Send message"}
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <ContactChannels />
          </Reveal>
        </div>
      </section>

    </SiteLayout>
  );
}
