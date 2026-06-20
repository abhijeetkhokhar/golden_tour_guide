import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/affiliate")({
  head: () => ({
    meta: [
      { title: "Affiliate Program — Earn 20% Commission" },
      {
        name: "description",
        content:
          "Join the Golden Tour Guide affiliate program and earn 20% commission on every booking you refer.",
      },
      {
        property: "og:title",
        content: "Affiliate Program — Golden Tour Guide",
      },
      {
        property: "og:description",
        content: "Earn 20% commission on every booking you refer.",
      },
    ],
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
  return (
    <SiteLayout>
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
              Bloggers, creators, hotels, concierges — if your audience travels
              to Spain, you'll love working with us.
            </p>
            <a
              href="https://goldentourguide.com/affiliate/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-8 py-4 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition"
            >
              Apply now
            </a>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-card p-8">
              <h2 className="text-2xl font-display text-gold">What you get</h2>
              <ul className="mt-6 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <Check className="size-5 text-gold shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
