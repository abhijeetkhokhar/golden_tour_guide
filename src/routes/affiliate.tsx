import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Check, Send } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { AffiliateSteps } from "@/components/AffiliateSteps";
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

      {/* HERO */}
      <section className="pt-8 pb-14 md:pt-12 md:pb-20">
        <div className="page-container grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h1 className="text-[clamp(2.5rem,1.6rem+3.6vw,4.25rem)] leading-[1.02] tracking-[-0.03em]">
              Earn 20% on every booking.
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
              Whether you share your content on social media, your website, or
              both, we have a program that’s built for you.
            </p>
            <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
              From sponsored activities to earning commission with affiliate links, explore the
              ways you can grow your online presence and earn with Golden Tour
              Guide.
            </p>
            <a href="#apply-now" className="btn btn-primary btn-lg mt-8">
              Apply now <ArrowDown className="size-4" aria-hidden />
            </a>
          </Reveal>

          {/* What you get */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-float md:p-7">
              <p className="tabular font-display text-6xl font-semibold tracking-tight text-ink">20%</p>
              <p className="mt-1 text-sm text-ink-muted">commission on every booking</p>
              <h2 className="mt-6 border-t border-line pt-6 text-xl">What you get</h2>
              <ul className="mt-4 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex gap-3 text-ink">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-success-soft">
                      <Check className="size-3.5 text-success" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <AffiliateSteps />

      {/* APPLICATION FORM */}
      <section id="apply-now" className="scroll-mt-24 py-16 md:py-20">
        <div className="page-container max-w-3xl">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8 md:p-10">
              <h2 className="section-title text-center">Join Us Now!</h2>
              <p className="mx-auto mt-2 max-w-lg text-center text-ink-soft">
                Let’s help travelers experience the world with confidence and
                joy.
              </p>

              <form onSubmit={handleSubmit} className="relative mt-8 space-y-5">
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
                  <label className="block">
                    <span className="field-label">
                      First Name<span className="req" aria-hidden>*</span>
                    </span>
                    <input
                      name="firstName"
                      maxLength={100}
                      required
                      autoComplete="given-name"
                      placeholder="First name here"
                      className="field-input"
                    />
                  </label>
                  <label className="block">
                    <span className="field-label">
                      Last Name<span className="req" aria-hidden>*</span>
                    </span>
                    <input
                      name="lastName"
                      maxLength={100}
                      required
                      autoComplete="family-name"
                      placeholder="Last name here"
                      className="field-input"
                    />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="field-label">
                      Email Address<span className="req" aria-hidden>*</span>
                    </span>
                    <input
                      name="email"
                      maxLength={200}
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Add email"
                      className="field-input"
                    />
                  </label>
                  <label className="block">
                    <span className="field-label">Phone</span>
                    <input
                      name="phone"
                      maxLength={50}
                      autoComplete="tel"
                      placeholder="Phone Number"
                      className="field-input"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="field-label">
                    Note<span className="req" aria-hidden>*</span>
                  </span>
                  <textarea
                    name="note"
                    maxLength={5000}
                    required
                    rows={5}
                    placeholder="Tell us about yourself and your audience..."
                    className="field-input"
                  />
                </label>
                <button type="submit" disabled={sending} className="btn btn-primary btn-lg w-full sm:w-auto">
                  <Send className="size-4" aria-hidden />
                  {sending ? "Applying…" : "Apply Now"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
