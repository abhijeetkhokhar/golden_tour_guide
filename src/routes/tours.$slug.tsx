import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Clock, Globe, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { getTourBySlug, tours, type Tour } from "@/data/tours";
import { TourCard } from "@/components/TourCard";

export const Route = createFileRoute("/tours/$slug")({
  loader: ({ params }): { tour: Tour } => {
    const tour = getTourBySlug(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.tour;
    if (!t) return { meta: [{ title: "Tour — Golden Tour Guide" }] };
    return {
      meta: [
        { title: `${t.title} — Golden Tour Guide` },
        { name: "description", content: t.tagline },
        { property: "og:title", content: t.title },
        { property: "og:description", content: t.tagline },
        { property: "og:image", content: t.image },
        { property: "og:type", content: "product" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: t.title,
            image: t.image,
            description: t.description,
            offers: { "@type": "Offer", price: t.price, priceCurrency: "EUR" },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: t.rating,
              reviewCount: t.reviews,
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="min-h-[60vh] grid place-items-center text-center px-6">
        <div>
          <h1 className="text-4xl font-display">Tour not found</h1>
          <Link
            to="/tours"
            className="mt-6 inline-block text-gold hover:underline"
          >
            ← Back to all tours
          </Link>
        </div>
      </div>
    </SiteLayout>
  ),
  errorComponent: () => (
    <SiteLayout>
      <div className="min-h-[60vh] grid place-items-center">
        <p>Something went wrong.</p>
      </div>
    </SiteLayout>
  ),
  component: TourDetail,
});

function TourDetail() {
  const { tour } = Route.useLoaderData();
  const others = tours.filter((t) => t.slug !== tour.slug).slice(0, 3);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative pt-16 md:pt-18 pb-16">
        <div className="absolute inset-0 -z-10">
          <img
            src={tour.image}
            alt=""
            aria-hidden
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/85 to-background" />
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-12 md:pt-20">
          <Link
            to="/tours"
            className="text-sm text-muted-foreground hover:text-gold"
          >
            ← All tours
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-navy-soft/80 px-3 py-1 text-xs">
                <MapPin className="size-3 text-gold" /> {tour.city}
              </span>
              {tour.award && (
                <span className="rounded-full bg-gradient-gold text-gold-foreground px-3 py-1 text-xs font-semibold">
                  {tour.award}
                </span>
              )}
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-display leading-[1.05]">
              {tour.title}
            </h1>
            <p className="mt-4 text-lg text-foreground/85">{tour.tagline}</p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1 text-gold">
                <Star className="size-4 fill-gold" /> {tour.rating.toFixed(1)}
              </span>
              <span>{tour.reviews.toLocaleString()} reviews</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-4" /> {tour.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe className="size-4" /> {tour.languages.join(", ")}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BOOKING BAR — top priority */}
      <section className="py-6 px-6 -mt-10">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="rounded-2xl border border-gold/20 bg-card/80 backdrop-blur-md p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    From
                  </p>
                  <p className="text-3xl md:text-4xl font-display text-gradient-gold leading-tight">
                    €{tour.price}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    per person
                  </p>
                </div>
                <div className="hidden sm:block h-10 w-px bg-white/10" />
                <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Check className="size-3 text-gold" /> Skip the queue
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="size-3 text-gold" /> Mobile voucher
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="size-3 text-gold" /> Free cancellation
                  </span>
                </div>
              </div>
              <a
                href={tour.rezdyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-8 py-3.5 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform text-base"
              >
                Book Now <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl font-display">About this tour</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {tour.description}
            </p>
            <h3 className="mt-10 text-xl font-display text-gold">Highlights</h3>
            <ul className="mt-4 space-y-3">
              {tour.highlights.map((h: string) => (
                <li key={h} className="flex gap-3 text-sm">
                  <Check className="size-5 text-gold shrink-0" /> {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-card p-6">
              <h3 className="text-xl font-display text-gold">
                What's included
              </h3>
              <ul className="mt-4 space-y-3">
                {tour.includes.map((i: string) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <Check className="size-5 text-gold shrink-0" /> {i}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-white/10 pt-6 text-sm text-muted-foreground">
                <p>
                  <b className="text-foreground">Duration:</b> {tour.duration}
                </p>
                <p className="mt-1">
                  <b className="text-foreground">Languages:</b>{" "}
                  {tour.languages.join(", ")}
                </p>
                <p className="mt-1">
                  <b className="text-foreground">Group:</b> Small group
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VIDEO */}
      <section className="px-6 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-elegant">
              <video
                src={tour.video}
                autoPlay
                loop
                muted
                playsInline
                aria-label={tour.title}
                className="w-full h-[60vh] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* OTHERS */}
      <section className="py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-display">You might also love</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t, i) => (
              <div key={t.slug}>
                <TourCard tour={t} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
