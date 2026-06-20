import { Award, Globe2, Heart, Users } from "lucide-react";
import { Reveal } from "./Reveal";

const values = [
  {
    icon: Award,
    title: "Officially Certified",
    text: "Every guide is licensed by the local Tourism Authority.",
  },
  {
    icon: Heart,
    title: "Travellers First",
    text: "Small groups, real attention, zero rushing.",
  },
  {
    icon: Users,
    title: "Local Storytellers",
    text: "Our guides live the cities they show you.",
  },
  {
    icon: Globe2,
    title: "Spain-wide",
    text: "From Barcelona to Madrid — and growing.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-xs tracking-[0.4em] text-gold uppercase">
            Our story
          </p>
          <h2 className="mt-3 text-4xl md:text-6xl font-display leading-[1.05]">
            We don't just show you Spain.
            <br />
            <span className="text-gradient-gold">We tell its stories.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Golden Tour Guide is a travel agency dedicated to iconic
            attractions. You can find, compare, and book amazing tours and
            incredible experiences. Different types of tours, tickets, and
            activities are available at your fingertips. We offer the best price
            guarantee for all Tours, Tickets, and Activities with a 100% refund
            policy on cancellations.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 max-w-6xl mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

      <div className="mt-20 max-w-4xl mx-auto px-6 prose prose-invert">
        <Reveal>
          <h3 className="text-3xl font-display text-gold">
            Award-winning, by travellers
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            In 2023 and 2024 our Park Güell and Sagrada Familia experiences
            received the highest accolades, establishing us as the most trusted
            guided-tour company in Barcelona. We're a small, hands-on team —
            every booking is read by a human, every guide is hand-picked.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            When you book with Golden Tour Guide you're supporting independent
            local guides, not a faceless platform. That's the whole point.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
