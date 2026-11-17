import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Check, Clock, Globe, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { BookNowButton } from "@/components/BookNowButton";
import { absoluteUrl, getTourBySlug, tours, type Tour } from "@/data/tours";
import { canonicalUrl, pageHead } from "@/lib/seo";
import { TourCard } from "@/components/TourCard";
import { LazyVideo } from "@/components/LazyVideo";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }): { tour: Tour } => {
    const tour = getTourBySlug(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.tour;
    if (!t) return { meta: [{ title: "Page not found - Golden Tour Guide" }] };
    const seo = pageHead({
      path: `/${t.slug}`,
      type: "product",
      title: t.seoTitle ?? `${t.title} - Golden Tour Guide`,
      description: t.seoDescription ?? `${t.tagline} ${t.description}`.slice(0, 160),
      image: t.image,
      breadcrumb: t.title,
    });
    return {
      ...seo,
      scripts: [
        ...seo.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: t.title,
            image: absoluteUrl(t.image),
            description: t.description,
            brand: { "@type": "Brand", name: "Golden Tour Guide" },
            offers: {
              "@type": "Offer",
              price: t.price,
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
              url: canonicalUrl(`/${t.slug}`),
            },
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
          <h1 className="text-4xl font-display">Page not found</h1>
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
            alt={tour.title}
            fetchPriority="high"
            decoding="sync"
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
            initial={{ opacity: 0.001, y: 20 }}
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
              <BookNowButton
                tour={tour}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-8 py-3.5 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform text-base"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl font-display">
              {tour.overview ? "Tour Overview" : "About this tour"}
            </h2>
            {(tour.overview ?? [tour.description]).map((para: string) => (
              <p key={para} className="mt-4 text-muted-foreground leading-relaxed">
                {para}
              </p>
            ))}
            <h3 className="mt-10 text-xl font-display text-gold">
              {tour.overview ? "Tour Highlights" : "Highlights"}
            </h3>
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

      {/* WHAT TO EXPECT — stop-by-stop itinerary (only for tours that have one) */}
      {tour.itinerary && (
        <section className="pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto px-6">
            <Reveal>
              <h2 className="text-3xl font-display">What to Expect</h2>
              <ol className="mt-8 space-y-6">
                {tour.itinerary.map((s: NonNullable<Tour["itinerary"]>[number], i: number) => (
                  <li
                    key={s.stop}
                    className="rounded-2xl border border-white/10 bg-card p-6 flex gap-5"
                  >
                    <span className="shrink-0 size-10 rounded-full bg-gradient-gold text-gold-foreground font-semibold grid place-items-center">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-display">
                        {s.stop}{" "}
                        <span className="text-sm font-sans text-gold">({s.duration})</span>
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      )}

      {/* MEETING POINT LOCATION */}
      <section className="pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="rounded-2xl border border-gold/20 bg-card/80 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-display flex items-center gap-2">
                  <MapPin className="size-6 text-gold shrink-0" /> Meeting Point Location
                </h2>
                {tour.meetingPoint.mapLines
                  .filter((l: string) => !l.startsWith("*"))
                  .map((l: string) => (
                    <p key={l} className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {l}
                    </p>
                  ))}
              </div>
              <Link
                to={tour.meetingPointRoute}
                className="shrink-0 inline-flex items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold/10 px-6 py-3 text-sm font-semibold transition"
              >
                {tour.meetingPoint.title} meeting point →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VIDEO */}
      <section className="px-6 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-elegant">
              <LazyVideo
                src={tour.video}
                poster={tour.image}
                ariaLabel={tour.title}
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
