import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import sagrada from "@/assets/tour-sagrada-familia.jpg";
import walking from "@/assets/tour-walking-800.webp";
import { SiteLayout } from "@/components/SiteLayout";
import { AboutMission } from "@/components/AboutMission";
import { AboutPillars } from "@/components/AboutPillars";
import { AboutAwards } from "@/components/AboutAwards";
import { AboutCTA } from "@/components/AboutCTA";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    ...pageHead({
      path: "/about-us",
      breadcrumb: "About Us",
      title: "About Us - Golden Tour Guide",
      description:
        "Join us for a seamless blend of adventure, culture, and unparalleled service. Your next unforgettable travel experience begins with Golden Tour Guide.",
    }),
  }),
  component: AboutPage,
});

const awards = [
  { year: 2023, title: "Best Guided Tour Agency", subtitle: "Barcelona Tourism Focus" },
  { year: 2024, title: "Travellers' Choice Award", subtitle: "Iconic Attractions Excellence" },
  { year: 2025, title: "Travellers' Choice Award", subtitle: "Tripadvisor" },
  { year: 2026, title: "Travellers' Choice Award", subtitle: "Tripadvisor" },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* HERO: words left, two of our tour photos right */}
      <section className="pt-8 pb-14 md:pt-12 md:pb-20">
        <div className="page-container grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0.001, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h1 className="text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] leading-[1.04] tracking-[-0.03em]">
              We don't just show Spain. We tell its stories.
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
              Golden Tour Guide is a travel agency dedicated to iconic
              attractions. You can find, compare, and book amazing tours and
              incredible experiences. Different types of tours, tickets, and
              activities are available at your fingertips. We offer the best
              price guarantee for all Tours, Tickets, and Activities with a 100%
              refund policy on cancellations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/tours" className="btn btn-primary btn-lg group">
                Browse Our Tours
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link to="/contact-us" className="btn btn-secondary btn-lg">
                Get In Touch
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-3 lg:col-span-6">
            <img
              src={sagrada}
              alt="Sagrada Familia, Barcelona"
              className="aspect-[3/4] size-full rounded-3xl bg-sand object-cover"
            />
            <div className="grid gap-3">
              <img
                src={walking}
                alt="A street in Barcelona's Gothic Quarter"
                loading="lazy"
                className="size-full min-h-0 rounded-3xl bg-sand object-cover"
              />
              <div className="rounded-3xl bg-gold-soft p-5">
                <p className="tabular font-display text-2xl font-semibold leading-tight text-ink sm:text-4xl">2023–2026</p>
                <p className="mt-1 text-sm font-medium text-amber">Award-winning every year</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutMission />

      <AboutPillars />

      <AboutAwards awards={awards} />

      <AboutCTA />
    </SiteLayout>
  );
}
