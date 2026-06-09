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
          <Link to="/tours" className="mt-6 inline-block text-gold hover:underline">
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
      <section className="relative pt-28 pb-16">
        <div className="absolute inset-0 -z-10">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/85 to-background" />
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-20">
          <Link to="/tours" className="text-sm text-muted-foreground hover:text-gold">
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
            <h1 className="mt-5 text-4xl md:text-6xl font-display leading-[1.05]">{tour.title}</h1>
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

      {/* IMAGE */}
      <section className="px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-elegant">
              <img src={tour.image} alt={tour.title} className="w-full h-[60vh] object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl font-display">About this tour</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{tour.description}</p>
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
              <h3 className="text-xl font-display text-gold">What's included</h3>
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
                  <b className="text-foreground">Languages:</b> {tour.languages.join(", ")}
                </p>
                <p className="mt-1">
                  <b className="text-foreground">Group:</b> Small group
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BOOK NOW */}
      <section className="pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-gold/30 bg-card/90 backdrop-blur p-8 shadow-gold text-center"
          >
            <p className="text-sm text-muted-foreground">From</p>
            <p className="mt-1 text-5xl font-display text-gradient-gold">€{tour.price}</p>
            <p className="mt-1 text-xs text-muted-foreground">per person · free cancellation</p>
            <a
              href={tour.rezdyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-6 py-3.5 font-semibold shadow-gold hover:scale-[1.02] active:scale-95 transition"
            >
              Book Now <ArrowUpRight className="size-4" />
            </a>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>✓ Skip the entrance queue</li>
              <li>✓ Mobile voucher accepted</li>
              <li>✓ Reserve now, pay later</li>
            </ul>
          </motion.div>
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
