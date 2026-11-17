import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles, Star, MessageSquare, Coins } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { submitAffiliate } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/affiliate")({
  head: () => ({
    ...pageHead({
      path: "/affiliate",
      breadcrumb: "Affiliate Program",
      title: "Join our Affiliate Program - Golden Tour Guide",
      description:
        "Unlock opportunities and earn as you share the joy of exploration - join the Golden Tour Guide Affiliate Program today!",
    }),
  }),
  component: AffiliatePage,
});

const perks = [
  "Industry-leading 20% commission on every booking",
  "Cookie window of 60 days",
  "Real-time dashboard and monthly payouts",
  "Marketing materials and ready-to-use creatives",
  "Dedicated affiliate manager",
];

const steps = [
  {
    title: "Sign Up",
    description:
      "Joining our affiliate program is free and easy. Simply complete the registration form, and your application will be reviewed by our team.",
    icon: Star,
  },
  {
    title: "Promote",
    description:
      "Once approved, you'll gain access to our marketing materials. Share these materials on your website, blog, or social media to attract potential travelers.",
    icon: MessageSquare,
  },
  {
    title: "Earn Commissions",
    description:
      "Whenever a customer referred by you books a trip or service with us, you'll earn a 20% commission. Commissions are paid on a monthly basis.",
    icon: Coins,
  },
];

function AffiliatePage() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    try {
      const result = await submitAffiliate({
        data: {
          firstName: String(formData.get("firstName") ?? ""),
          lastName: String(formData.get("lastName") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          note: String(formData.get("note") ?? ""),
          website: String(formData.get("website") ?? ""),
        },
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Application submitted successfully! We will get back to you soon.");
      form.reset();
    } catch {
      toast.error(
        "Something went wrong. Please try again or email us at hello@goldentourguide.com.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <SiteLayout>
      <Toaster richColors position="top-center" />
      <section className="pt-24 md:pt-40 pb-24 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 size-[500px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 size-[500px] rounded-full bg-navy-soft/40 blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Reveal>
            <Sparkles className="size-8 text-gold mx-auto animate-sparkle" />
            <p className="mt-3 text-xs tracking-[0.4em] text-gold uppercase">
              Affiliate program
            </p>
            <h1 className="mt-3 text-5xl md:text-7xl font-display leading-[1.05]">
              Earn <span className="text-gradient-gold">20%</span> on every
              booking.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you share your content on social media, your website, or
              both, we have a program that’s built for you. <br></br>
              From sponsored activities to earning commission with affiliate links, explore the
              ways you can grow your online presence and earn with Golden Tour
              Guide.
            </p>
            <a
              href="#apply-now"
              className="mt-10 inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-8 py-4 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition"
            >
              Apply now
            </a>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Perks Section (What you get) */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-card p-8 h-full animate-fadeIn">
                <h2 className="text-2xl font-display text-gold">
                  What you get
                </h2>
                <ul className="mt-6 space-y-4">
                  {perks.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="size-5 text-gold shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* How It Works Section */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-card p-8 h-full animate-fadeIn">
                <h2 className="text-2xl font-display text-white">
                  How It Works
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Make money through your website, blog, or offline.
                </p>
                <div className="mt-6 space-y-6">
                  {steps.map((s, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="size-12 rounded-xl bg-gold text-gold-foreground flex items-center justify-center shrink-0 shadow-sm">
                        <s.icon className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg text-white font-semibold">
                          {s.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                          {s.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="apply-now" className="pb-24 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-card p-8 md:p-12 shadow-elegant">
              <h2 className="text-3xl font-display text-center text-white">
                Join Us Now !
              </h2>
              <p className="mt-2 text-sm text-center text-muted-foreground max-w-lg mx-auto">
                let’s help travelers experience the world with confidence and
                joy.
              </p>

              <form onSubmit={handleSubmit} className="relative mt-8 space-y-6">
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
                  <label className="block">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
                      First Name{" "}
                      <span className="text-red-500 font-sans">*</span>
                    </span>
                    <input
                      name="firstName"
                      maxLength={100}
                      required
                      placeholder="First name here"
                      className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 text-white placeholder-muted-foreground/60 focus:outline-none focus:border-gold transition"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
                      Last Name{" "}
                      <span className="text-red-500 font-sans">*</span>
                    </span>
                    <input
                      name="lastName"
                      maxLength={100}
                      required
                      placeholder="Last name here"
                      className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 text-white placeholder-muted-foreground/60 focus:outline-none focus:border-gold transition"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <label className="block">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
                      Email Address{" "}
                      <span className="text-red-500 font-sans">*</span>
                    </span>
                    <input
                      name="email"
                      maxLength={200}
                      type="email"
                      required
                      placeholder="Add email"
                      className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 text-white placeholder-muted-foreground/60 focus:outline-none focus:border-gold transition"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                      Phone
                    </span>
                    <input
                      name="phone"
                      maxLength={50}
                      placeholder="Phone Number"
                      className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 text-white placeholder-muted-foreground/60 focus:outline-none focus:border-gold transition"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
                    Note <span className="text-red-500 font-sans">*</span>
                  </span>
                  <textarea
                    name="note"
                    maxLength={5000}
                    required
                    rows={5}
                    placeholder="Tell us about yourself and your audience..."
                    className="mt-2 w-full rounded-lg bg-background border border-white/10 px-4 py-3 text-white placeholder-muted-foreground/60 focus:outline-none focus:border-gold transition resize-y"
                  />
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center rounded-lg bg-gold text-gold-foreground px-8 py-3.5 font-semibold tracking-wider hover:bg-gold/90 hover:scale-[1.02] active:scale-95 transition disabled:opacity-60 disabled:pointer-events-none uppercase text-sm cursor-pointer"
                  >
                    {sending ? "Applying…" : "Apply Now"}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
