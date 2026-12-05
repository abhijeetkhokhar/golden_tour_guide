import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ContactChannels } from "@/components/ContactChannels";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { submitContact } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    ...pageHead({
      path: "/contact-us",
      breadcrumb: "Contact Us",
      title: "Contact Us - Golden Tour Guide",
      description:
        "Connect with us at Golden Tour Guide for personalized travel experiences. Your journey begins with a simple click – reach out to us today.",
    }),
  }),
  component: ContactPage,
});

function ContactPage() {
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
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Message sent — we'll be in touch within 24 hours.");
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
              Say hola.
            </h1>
            <p className="mt-3 max-w-xl text-lg text-ink-soft">
              For any inquiries regarding our tours, feel free to either send us
              an email or give us a call.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM | CHANNELS */}
      <section className="pb-16 md:pb-20">
        <div className="page-container grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-2xl">Send a Message</h2>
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
                    How can we help?
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    maxLength={5000}
                    required
                    rows={5}
                    className="field-input"
                    placeholder="Tell us about your tour plans, preferred dates, and any special requests..."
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

      {/* MAP */}
      <section className="border-t border-line bg-sand/50 py-14 md:py-16">
        <div className="page-container">
          <Reveal>
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="section-title">Office Location</h2>
                <p className="mt-2 text-ink-soft">
                  Find us in the heart of Barcelona's Eixample district.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Calle+Rossello+132,+Barcelona,+Spain"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm self-start sm:self-auto"
              >
                Open in Google Maps <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.415033878072!2d2.1524317774906917!3d41.386762396349586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a28f7004fcf1%3A0xc3cf23c6c97a89f2!2sCarrer%20de%20Rossell%C3%B3%2C%20132%2C%20L&#39;Eixample%2C%2008036%20Barcelona%2C%20Spain!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                title="Golden Tour Guide Office Location Map"
                className="h-[22rem] w-full md:h-[26rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
