import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Globe2, Heart, Users, ShieldCheck, ArrowRight, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Discover our story, values, and why travelers choose us. Golden Tour Guide is an award-winning agency offering certified guided tours in Barcelona and Madrid.",
      },
      { property: "og:title", content: "About Us — Golden Tour Guide" },
      {
        property: "og:description",
        content: "Discover our story. Award-winning certified guided tours in Spain.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Award,
    title: "Officially Certified",
    text: "Every guide is licensed by the local Tourism Authority, ensuring deep historical context and professional service.",
    tag: "Certified",
  },
  {
    icon: Heart,
    title: "Travellers First",
    text: "We curate small groups, focus on real attention, and offer zero rushing to give you an authentic experience.",
    tag: "Quality",
  },
  {
    icon: Users,
    title: "Local Storytellers",
    text: "Our guides don't just memorize facts — they live in, love, and actively shape the cities they show you.",
    tag: "Authentic",
  },
  {
    icon: Globe2,
    title: "Spain-Wide",
    text: "From Barcelona's modernist architecture to Madrid's royal courts, our handpicked network has you covered.",
    tag: "Network",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* HEADER SECTION */}
      <section className="pt-32 md:pt-44 pb-12 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-soft/20 to-transparent pointer-events-none" />
        <div className="absolute -top-32 -left-32 size-[500px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.4em] text-gold uppercase font-semibold">
              Behind the Scenes
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-display">
              We don't just show Spain.{" "}
              <span className="text-gradient-gold">We tell its stories.</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              Golden Tour Guide is a travel agency dedicated to iconic
              attractions. You can find, compare, and book amazing tours and
              incredible experiences. Different types of tours, tickets, and
              activities are available at your fingertips. We offer the best
              price guarantee for all Tours, Tickets, and Activities with a 100%
              refund policy on cancellations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CORE STORY */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 space-y-6">
              <Reveal>
                <h2 className="text-3xl md:text-4xl font-display text-gradient-gold">
                  Our Mission & Philosophy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our vision is to become one of the most trusted names in the
                  tourism industry by delivering exceptional travel experiences
                  that inspire and create lasting memories. We believe every
                  journey should be enjoyable, seamless, and filled with
                  meaningful moments. Through quality service, careful planning,
                  and a commitment to customer satisfaction, we strive to make
                  every trip truly unforgettable.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We are dedicated to exceeding expectations by providing
                  reliable support, personalized experiences, and outstanding
                  value. As we continue to grow, our focus remains on
                  innovation, excellence, and building lasting relationships
                  with travelers while creating memorable journeys that people
                  can trust and enjoy.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-5 relative">
              <Reveal delay={0.15}>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card p-8 shadow-elegant">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
                  <h3 className="font-display text-xl text-gold mb-4 flex items-center gap-2">
                    <ShieldCheck className="size-5 shrink-0" />
                    Our Guarantee
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>100% Refundable up to 24 hours prior</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>Strictly limited small groups</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>Verified, certified local guides only</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>Authentic routes and historical depth</span>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES / PILLARS */}
      <section className="py-20 border-t border-white/10 bg-navy-deep/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <p className="text-xs tracking-[0.4em] text-gold uppercase">
                What drives us
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-display">
                The pillars of our experiences
              </h2>
              <p className="mt-4 text-muted-foreground text-sm md:text-base">
                We design and operate every single itinerary around four core
                values to ensure your time in Spain is unforgettable.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-white/10 bg-card p-6 shadow-elegant hover:border-gold/40 transition-colors relative flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center">
                      <div className="inline-flex items-center justify-center size-12 rounded-xl bg-gradient-gold text-gold-foreground shadow-gold">
                        <v.icon className="size-6" />
                      </div>
                      <span className="text-xs font-semibold text-gold tracking-wider uppercase font-mono">
                        {v.tag}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-display group-hover:text-gold transition-colors">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 text-xs text-gold">
                    Pillar 0{i + 1}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS SECTION */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl -z-10" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-1 text-gold mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-5 fill-gold animate-pulse"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <h3 className="text-3xl md:text-4xl font-display text-gradient-gold">
              Award-Winning Guided Experiences
            </h3>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              In 2023 and 2024, our Park Güell and Sagrada Família guided walks
              were rated among the best experiences in Barcelona, achieving high
              traveller accolades.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
              <div className="border border-white/10 bg-card shadow-elegant rounded-2xl p-6 text-center hover:border-gold/30 transition-colors">
                <span className="block text-3xl font-display text-gradient-gold font-bold">
                  2023
                </span>
                <span className="block text-sm font-semibold mt-1">
                  Best Guided Tour Agency
                </span>
                <span className="block text-xs text-muted-foreground mt-1">
                  Barcelona Tourism Focus
                </span>
              </div>
              <div className="border border-white/10 bg-card shadow-elegant rounded-2xl p-6 text-center hover:border-gold/30 transition-colors">
                <span className="block text-3xl font-display text-gradient-gold font-bold">
                  2024
                </span>
                <span className="block text-sm font-semibold mt-1">
                  Travellers' Choice Award
                </span>
                <span className="block text-xs text-muted-foreground mt-1">
                  Iconic Attractions Excellence
                </span>
              </div>
            </div>
            <p className="mt-8 text-sm text-muted-foreground italic">
              "We're a small, hands-on team — every booking is read by a human,
              and every guide is personally hand-picked."
            </p>
          </Reveal>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-20 border-t border-white/10 bg-gradient-to-t from-navy-deep to-navy-soft/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-display mb-6">
              Ready to explore with us?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-sm md:text-base">
              Browse our small-group guided tours and private excursions. Secure
              your spot today with flexible cancellations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/tours"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-7 py-3.5 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                Browse Our Tours
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center rounded-full border border-white/20 hover:border-gold hover:text-gold px-7 py-3.5 font-semibold transition"
              >
                Get In Touch
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
