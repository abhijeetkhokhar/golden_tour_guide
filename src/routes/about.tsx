import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, Heart, Users } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import hero from "@/assets/hero-barcelona.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Meet the team behind Golden Tour Guide — certified local guides delivering award-winning experiences across Spain since 2011.",
      },
      { property: "og:title", content: "About — Golden Tour Guide" },
      { property: "og:description", content: "Award-winning certified guides across Spain." },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Award,
    title: "Officially Certified",
    text: "Every guide is licensed by the local Tourism Authority.",
  },
  { icon: Heart, title: "Travellers First", text: "Small groups, real attention, zero rushing." },
  { icon: Users, title: "Local Storytellers", text: "Our guides live the cities they show you." },
  { icon: Globe2, title: "Spain-wide", text: "From Barcelona to Madrid — and growing." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <img
          src={hero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 to-background" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.4em] text-gold uppercase">Our story</p>
            <h1 className="mt-3 text-5xl md:text-7xl font-display leading-[1.05]">
              We don't just show you Spain.
              <br />
              <span className="text-gradient-gold">We tell its stories.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Golden Tour Guide is a Barcelona-born travel agency. Since 2011 we've helped over
              250,000 travellers skip queues, meet certified local guides and walk away with stories
              worth retelling.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-card/60 p-6 hover:border-gold/50 transition">
                <div className="inline-flex items-center justify-center size-12 rounded-xl bg-gradient-gold text-gold-foreground shadow-gold">
                  <v.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-display">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 prose prose-invert">
          <Reveal>
            <h2 className="text-4xl font-display text-gold">Award-winning, by travellers</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              In 2023 and 2024 our Park Güell and Sagrada Familia experiences received the highest
              accolades, establishing us as the most trusted guided-tour company in Barcelona. We're
              a small, hands-on team — every booking is read by a human, every guide is hand-picked.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              When you book with Golden Tour Guide you're supporting independent local guides, not a
              faceless platform. That's the whole point.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
