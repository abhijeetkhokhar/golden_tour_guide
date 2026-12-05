import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { MeetingPointPromo } from "@/components/MeetingPointPromo";
import { TourCard } from "@/components/TourCard";
import { Reveal } from "@/components/Reveal";
import { tours } from "@/data/tours";

const cities = ["All", "Barcelona", "Madrid"] as const;
type City = (typeof cities)[number];

export const Route = createFileRoute("/tours/")({
  head: () => ({
    ...pageHead({
      path: "/tours",
      breadcrumb: "All Tours",
      title: "All Tours - Golden Tour Guide",
      description:
        "Browse our certified skip-the-line guided tours in Barcelona and Madrid: Park Güell, Sagrada Familia, Royal Palace and more.",
    }),
  }),
  component: ToursPage,
});

function ToursPage() {
  const [city, setCity] = useState<City>("All");
  const filtered =
    city === "All" ? tours : tours.filter((t) => t.city === city);
  const countFor = (c: City) => (c === "All" ? tours.length : tours.filter((t) => t.city === c).length);

  return (
    <SiteLayout>
      <section className="pt-8 pb-7 md:pt-12 md:pb-9">
        <div className="page-container">
          <Reveal>
            <h1 className="max-w-3xl text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] tracking-[-0.03em]">
              Every moment, expertly guided.
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-ink-soft">
              Skip-the-line tickets and certified local guides. Pick your city
              and start exploring.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter bar: sticks under the header while browsing */}
      <div className="sticky top-[4.5rem] z-30 border-y border-line bg-white/95 backdrop-blur-sm md:top-20">
        <div className="page-container flex flex-wrap items-center justify-between gap-3 py-3">
          <div role="group" aria-label="Filter tours by city" className="flex flex-wrap gap-2">
            {cities.map((c) => {
              const active = city === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  aria-pressed={active}
                  className={`relative inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "border-ink text-white"
                      : "border-line bg-white text-ink hover:border-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="city-filter-active"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-ink"
                      aria-hidden
                    />
                  )}
                  <span className="relative">{c}</span>
                  <span
                    className={`tabular relative rounded-full px-1.5 py-0.5 text-xs ${
                      active ? "bg-white/15 text-white" : "bg-sand text-ink-muted"
                    }`}
                  >
                    {countFor(c)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="tabular text-sm text-ink-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "tour" : "tours"}
            {city !== "All" && ` in ${city}`}
          </p>
        </div>
      </div>

      <section className="py-10 md:py-14">
        <div className="page-container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((t, i) => (
              <TourCard key={t.slug} tour={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Help for travellers who have already booked */}
      <section className="pb-16 md:pb-24">
        <div className="page-container">
          <MeetingPointPromo />
        </div>
      </section>
    </SiteLayout>
  );
}
