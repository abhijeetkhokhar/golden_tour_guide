import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { submitContact } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Get in touch with the Golden Tour Guide team in Barcelona. Email, phone, WhatsApp and meeting-point info.",
      },
      { property: "og:title", content: "Contact — Golden Tour Guide" },
      { property: "og:description", content: "Talk to a real human about your next tour." },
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
      await submitContact({
        data: {
          name: String(formData.get("name")),
          lastName: String(formData.get("lastName")),
          email: String(formData.get("email")),
          message: String(formData.get("message")),
        },
      });
      toast.success("Message sent — we'll be in touch within 24 hours.");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />
      <section className="pt-40 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">Contact</p>
            <h1 className="mt-3 text-5xl md:text-6xl font-display">
              Say <span className="text-gradient-gold">hola</span>.
            </h1>
            <p className="mt-5 text-muted-foreground max-w-xl">
              Standing by 24/7. Tell us what you'd like to see and we'll match you with the perfect
              guide.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-card p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-sm font-medium">First Name</span>
                  <input
                    name="name"
                    required
                    className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold transition"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium">Last Name</span>
                  <input
                    name="lastName"
                    required
                    className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold transition"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input
                  name="email"
                  required
                  type="email"
                  className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold transition"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">How can we help?</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 focus:outline-none focus:border-gold transition"
                />
              </label>
              <button
                disabled={sending}
                className="inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-7 py-3 font-semibold shadow-gold hover:scale-[1.02] active:scale-95 transition disabled:opacity-60 disabled:pointer-events-none"
              >
                {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4">
                <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg">Visit us</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Calle Rossello 132, 3-1, 08036 Barcelona, Spain
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4">
                <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg">Email</h3>
                  <a
                    href="mailto:hello@goldentourguide.com"
                    className="text-sm text-muted-foreground hover:text-gold"
                  >
                    hello@goldentourguide.com
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-card p-6 flex gap-4">
                <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0">
                  <Phone className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg">Call</h3>
                  <a
                    href="tel:+34623414709"
                    className="text-sm text-muted-foreground hover:text-gold"
                  >
                    +34 623 414 709
                  </a>
                </div>
              </div>
              <a
                href="https://wa.me/34623414709"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-gold/40 bg-gradient-to-br from-navy-soft to-navy-deep p-6 flex gap-4 hover:scale-[1.01] transition"
              >
                <div className="size-12 rounded-xl bg-gradient-gold text-gold-foreground inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg">WhatsApp</h3>
                  <p className="text-sm text-muted-foreground">
                    Fastest way to reach us — usually replies in minutes.
                  </p>
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
