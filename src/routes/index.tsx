import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ValueProps } from "@/components/ValueProps";
import { TourCard } from "@/components/TourCard";
import { Counter } from "@/components/Counter";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { tours } from "@/data/tours";
import hero from "@/assets/hero-barcelona.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Golden Tour Guide — Skip-the-Line Tours in Barcelona & Madrid",
      },
      {
        name: "description",
        content:
          "Book certified, award-winning guided tours: Park Güell, Sagrada Familia, Royal Palace and more. Skip-the-line, small groups, real local guides.",
      },
      {
        property: "og:title",
        content: "Golden Tour Guide — Skip-the-Line Tours in Spain",
      },
      {
        property: "og:description",
        content:
          "Award-winning certified guided tours in Barcelona and Madrid.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <img
          src={hero}
          alt="Park Güell overlooking Barcelona at golden hour"
          width={1920}
          height={1088}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/55 to-navy-deep" />
        <div className="absolute inset-0 grain" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 md:pt-32 pb-24 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display leading-[1.02] max-w-5xl"
          >
            Book your <span className="text-gradient-gold">guided tour</span>
            <br /> across Spain.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-xl text-lg text-foreground/85"
          >
            Skip the queues. Walk with certified local guides. From Park Güell's
            mosaics to Madrid's Royal Palace — see Spain the way it deserves.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/tours"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-7 py-4 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
            >
              Discover tours
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#about"
              className="inline-flex items-center rounded-full border border-white/25 hover:border-gold hover:text-gold px-7 py-4 font-semibold transition"
            >
              Why travellers love us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-14 flex items-center gap-6 text-sm text-foreground/80"
          >
            <div className="flex -space-x-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-gold" />
              ))}
            </div>
            <span>
              <b className="text-foreground">4.9/5</b> from 45,000+ travellers
            </span>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-foreground/50"
        >
          <span className="text-xs tracking-[0.4em]">SCROLL</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-4" />
          </motion.div>
        </motion.div>
      </section>

      <ValueProps />

      {/* FEATURED TOURS */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs tracking-[0.4em] text-gold uppercase">
                  The best guided tours
                </p>
                <h2 className="mt-3 text-4xl md:text-5xl font-display max-w-2xl">
                  Most-loved experiences in{" "}
                  <span className="text-gradient-gold">Spain</span>.
                </h2>
              </div>
              <Link
                to="/tours"
                className="text-sm text-gold hover:underline underline-offset-4"
              >
                View all tours →
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((t, i) => (
              <TourCard key={t.slug} tour={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-24 border-y border-white/10 bg-navy-deep/40">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {[
            { v: 250, s: "K+", l: "Happy Travellers" },
            { v: 12, s: "+", l: "Locations" },
            { v: 80, s: "+", l: "Professional Guides" },
            { v: 14, s: "+", l: "Years Experience" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="text-5xl md:text-6xl font-display text-gradient-gold">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <p className="mt-3 text-sm tracking-widest uppercase text-muted-foreground">
                {s.l}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />
      <AboutSection />
      <ContactSection />
      <CTASection />
    </SiteLayout>
  );
}
