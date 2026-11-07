import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { submitContact } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: [
      { title: "Contact Us — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Reach out to Golden Tour Guide for questions, private excursions, custom itineraries, or booking assistance in Barcelona and Madrid.",
      },
      { property: "og:title", content: "Contact Us — Golden Tour Guide" },
      {
        property: "og:description",
        content: "Get in touch with our certified tour agency. We usually respond in under 24 hours.",
      },
    ],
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

      {/* HEADER SECTION */}
      <section className="pt-32 md:pt-44 pb-12 border-b border-white/10 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-soft/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold uppercase font-semibold">
              Get in touch
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-display">
              Say <span className="text-gradient-gold">hola</span>.
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl text-sm sm:text-base">
              For any inquiries regarding our tours, feel free to either send us
              an email or give us a call.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM AND INFO SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8 shadow-elegant">
                  <h2 className="text-2xl font-display mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="relative space-y-6">
                    {/* Honeypot: hidden from people, bots fill it in */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    />
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name-input"
                          className="block text-sm font-medium text-foreground/80"
                        >
                          First Name
                        </label>
                        <input
                          id="name-input"
                          name="name"
                          required
                          type="text"
                          className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition text-sm text-foreground"
                          placeholder="e.g. Maria"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lastname-input"
                          className="block text-sm font-medium text-foreground/80"
                        >
                          Last Name
                        </label>
                        <input
                          id="lastname-input"
                          name="lastName"
                          required
                          type="text"
                          className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition text-sm text-foreground"
                          placeholder="e.g. Garcia"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="email-input"
                        className="block text-sm font-medium text-foreground/80"
                      >
                        Email Address
                      </label>
                      <input
                        id="email-input"
                        name="email"
                        required
                        type="email"
                        className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition text-sm text-foreground"
                        placeholder="e.g. maria@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message-input"
                        className="block text-sm font-medium text-foreground/80"
                      >
                        How can we help?
                      </label>
                      <textarea
                        id="message-input"
                        name="message"
                        required
                        rows={5}
                        className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 transition text-sm text-foreground resize-none"
                        placeholder="Tell us about your tour plans, preferred dates, and any special requests..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-gradient-gold text-gold-foreground px-8 py-3.5 font-semibold shadow-gold hover:scale-[1.02] active:scale-95 transition disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                    >
                      {sending ? "Sending message…" : "Send message"}
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>

            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4 hover:border-gold/30 transition">
                  <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0 shadow-gold">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-gold">
                      Visit Our Office
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      Calle Rossello 132, 3-1, <br />
                      08036 Barcelona, Spain
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4 hover:border-gold/30 transition">
                  <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0 shadow-gold">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-gold">
                      Email Support
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Our customer team is ready to assist.
                    </p>
                    <a
                      href="mailto:hello@goldentourguide.com"
                      className="text-sm font-semibold text-foreground hover:text-gold transition block mt-1 underline underline-offset-4"
                    >
                      hello@goldentourguide.com
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4 hover:border-gold/30 transition">
                  <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0 shadow-gold">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-gold">Call Us</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Available Mon-Fri, 9:00 - 18:00 (CET).
                    </p>
                    <a
                      href="tel:+34623414709"
                      className="text-sm font-semibold text-foreground hover:text-gold transition block mt-1"
                    >
                      +34 623 414 709
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <a
                  href="https://wa.me/34623414709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 p-6 flex gap-4 hover:scale-[1.01] hover:border-emerald-500/60 transition shadow-lg"
                >
                  <div className="size-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white inline-flex items-center justify-center shrink-0">
                    <MessageCircle className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-emerald-400">
                      Direct WhatsApp
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      Fastest way to reach us for immediate support.
                    </p>
                  </div>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* MAP EMBED SECTION */}
      <section className="py-12 border-t border-white/10 bg-navy-deep/20">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-display">Office Location</h2>
                <p className="text-sm text-muted-foreground">
                  Find us in the heart of Barcelona's Eixample district.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Calle+Rossello+132,+Barcelona,+Spain"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-gold hover:underline"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-elegant bg-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.415033878072!2d2.1524317774906917!3d41.386762396349586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a28f7004fcf1%3A0xc3cf23c6c97a89f2!2sCarrer%20de%20Rossell%C3%B3%2C%20132%2C%20L&#39;Eixample%2C%2008036%20Barcelona%2C%20Spain!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                title="Golden Tour Guide Office Location Map"
                className="w-full h-[380px] filter grayscale invert brightness-90 contrast-90"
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
