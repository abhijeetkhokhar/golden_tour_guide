import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { TourCard } from "@/components/TourCard";
import { Reveal } from "@/components/Reveal";
import { tours } from "@/data/tours";

const cities = ["All", "Barcelona", "Madrid"] as const;
type City = (typeof cities)[number];

export const Route = createFileRoute("/tours/")({
  head: () => ({
    meta: [
      { title: "All Tours — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Browse our certified skip-the-line guided tours in Barcelona and Madrid: Park Güell, Sagrada Familia, Royal Palace and more.",
      },
      { property: "og:title", content: "All Tours — Golden Tour Guide" },
      {
        property: "og:description",
        content: "Certified skip-the-line guided tours across Spain.",
      },
    ],
  }),
  component: ToursPage,
});

function ToursPage() {
  const [city, setCity] = useState<City>("All");
  const filtered =
    city === "All" ? tours : tours.filter((t) => t.city === city);

  return (
    <SiteLayout>
      <section className="pt-24 md:pt-40 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Our tours
            </p>
            <h1 className="mt-3 text-5xl md:text-6xl font-display max-w-3xl">
              Every <span className="text-gradient-gold">moment</span>, expertly
              guided.
            </h1>
            <p className="mt-5 text-muted-foreground max-w-2xl">
              Skip-the-line tickets, certified local guides, small groups. Pick
              your city and start exploring.
            </p>
          </Reveal>

          <div className="mt-10 flex gap-2 flex-wrap">
            {cities.map((c) => (
              <button
                key={c}
                onClick={() => setCity(c)}
                className={`rounded-full px-5 py-2 text-sm font-medium border transition ${
                  city === c
                    ? "bg-gradient-gold text-gold-foreground border-transparent shadow-gold"
                    : "border-white/20 hover:border-gold hover:text-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t, i) => (
            <TourCard key={t.slug} tour={t} index={i} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
