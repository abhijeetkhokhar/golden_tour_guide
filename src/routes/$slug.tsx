import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  Ticket,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { BookNowButton } from "@/components/BookNowButton";
import { absoluteUrl, getTourBySlug, tours, type Tour } from "@/data/tours";
import { canonicalUrl, pageHead } from "@/lib/seo";
import { TourCard } from "@/components/TourCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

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
      <div className="page-container grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <h1 className="text-4xl">Page not found</h1>
          <p className="mt-3 text-ink-soft">This tour doesn't exist or has moved.</p>
          <Link to="/tours" className="btn btn-primary mt-8">
            <ArrowLeft className="size-4" aria-hidden /> Back to all tours
          </Link>
        </div>
      </div>
    </SiteLayout>
  ),
  errorComponent: () => (
    <SiteLayout>
      <div className="page-container grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <h1 className="text-3xl">Something went wrong.</h1>
          <Link to="/tours" className="btn btn-secondary mt-8">
            Back to all tours
          </Link>
        </div>
      </div>
    </SiteLayout>
  ),
  component: TourDetail,
});

/** The three promises shown next to every Book Now (same items as before the redesign). */
const promises = [
  { icon: Ticket, label: "Skip the queue" },
  { icon: Smartphone, label: "Mobile voucher" },
  { icon: ShieldCheck, label: "Free cancellation" },
];

function Rating({ tour }: { tour: Tour }) {
  return (
    <span className="tabular inline-flex items-center gap-1.5 text-sm">
      <Star className="size-4 fill-gold text-gold" aria-hidden />
      <span className="font-semibold text-ink">{tour.rating.toFixed(1)}</span>
      <span className="text-ink-muted">({tour.reviews.toLocaleString("en-US")} reviews)</span>
    </span>
  );
}

function BookingCard({ tour }: { tour: Tour }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-float">
      <p className="text-sm text-ink-muted">From</p>
      <p className="tabular flex items-baseline gap-2">
        <span className="font-display text-4xl font-semibold tracking-tight text-ink">€{tour.price}</span>
        <span className="text-sm text-ink-muted">per person</span>
      </p>
      <div className="mt-2">
        <Rating tour={tour} />
      </div>

      <BookNowButton tour={tour} className="btn btn-primary btn-lg mt-5 w-full" />

      <ul className="mt-5 space-y-3 border-t border-line pt-5 text-[0.9375rem]">
        {promises.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className={`flex items-center gap-3 ${label === "Free cancellation" ? "text-success font-medium" : "text-ink"}`}
          >
            <Icon className="size-[1.125rem] shrink-0" aria-hidden />
            {label}
          </li>
        ))}
        <li className="flex items-center gap-3 text-ink">
          <Clock className="size-[1.125rem] shrink-0 text-ink-muted" aria-hidden />
          <span className="tabular">{tour.duration}</span>
        </li>
        <li className="flex items-start gap-3 text-ink">
          <Globe className="mt-0.5 size-[1.125rem] shrink-0 text-ink-muted" aria-hidden />
          {tour.languages.join(", ")}
        </li>
      </ul>

      <a
        href="https://wa.me/34623414709"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-sand px-4 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-line"
      >
        <WhatsAppIcon className="size-4 text-whatsapp" />
        Questions before booking? WhatsApp us
      </a>
    </div>
  );
}

function TourDetail() {
  const { tour } = Route.useLoaderData();
  const others = tours.filter((t) => t.slug !== tour.slug).slice(0, 3);
  const meetingLines = tour.meetingPoint.mapLines.filter((l: string) => !l.startsWith("*"));

  return (
    <SiteLayout mobileBookingBar>
      {/* TITLE */}
      <section className="pt-6 md:pt-8">
        <div className="page-container">
          <Link
            to="/tours"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden /> All tours
          </Link>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">
              <MapPin className="size-3.5 text-ink-muted" aria-hidden /> {tour.city}
            </span>
            {tour.award && <span className="chip chip-gold">{tour.award}</span>}
          </div>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] [overflow-wrap:break-word]">
            {tour.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{tour.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <Rating tour={tour} />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-ink-muted" aria-hidden />
              <span className="tabular">{tour.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="size-4 text-ink-muted" aria-hidden />
              {tour.languages.join(", ")}
            </span>
          </div>
        </div>
      </section>

      {/* GALLERY + CONTENT | BOOKING CARD */}
      <section className="pt-6 pb-16 md:pt-8 md:pb-24">
        <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-12">
          <div className="min-w-0">
            {/* Gallery: main photo, tour video, meeting point photo */}
            <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:grid-rows-2">
              <div className="overflow-hidden rounded-3xl bg-sand sm:row-span-2">
                <img
                  src={tour.image}
                  alt={tour.title}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] size-full object-cover sm:aspect-auto sm:min-h-[26rem]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:contents">
                <div className="overflow-hidden rounded-2xl bg-sand sm:rounded-3xl">
                  <video
                    src={tour.video}
                    poster={tour.image}
                    preload="none"
                    controls
                    muted
                    playsInline
                    aria-label={`${tour.shortTitle} video`}
                    className="aspect-[4/3] size-full bg-navy-deep object-cover sm:aspect-auto"
                  />
                </div>
                <Link
                  to={tour.meetingPointRoute}
                  className="group relative block overflow-hidden rounded-2xl bg-sand sm:rounded-3xl"
                >
                  <img
                    src={tour.meetingPoint.entranceImage}
                    alt={`${tour.meetingPoint.title} meeting point`}
                    loading="lazy"
                    className="aspect-[4/3] size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:aspect-auto"
                  />
                  <span className="absolute inset-x-2 bottom-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-ink shadow-xs sm:inset-x-auto sm:left-3 sm:bottom-3">
                    <MapPin className="size-3.5" aria-hidden /> Meeting point
                  </span>
                </Link>
              </div>
            </div>

            {/* Overview */}
            <Reveal className="mt-12 md:mt-14">
              <h2 className="section-title">{tour.overview ? "Tour Overview" : "About this tour"}</h2>
              <div className="mt-4 max-w-[68ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                {(tour.overview ?? [tour.description]).map((para: string) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>

            {/* Highlights + Included */}
            <Reveal className="mt-12 grid gap-8 border-t border-line pt-12 md:grid-cols-2">
              <div>
                <h2 className="text-2xl">{tour.overview ? "Tour Highlights" : "Highlights"}</h2>
                <ul className="mt-5 space-y-3.5">
                  {tour.highlights.map((h: string) => (
                    <li key={h} className="flex gap-3 text-ink">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold-soft">
                        <Star className="size-3.5 fill-gold text-gold" aria-hidden />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl">What's included</h2>
                <ul className="mt-5 space-y-3.5">
                  {tour.includes.map((i: string) => (
                    <li key={i} className="flex gap-3 text-ink">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-success-soft">
                        <Check className="size-3.5 text-success" aria-hidden />
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* What to Expect — stop-by-stop itinerary (only for tours that have one) */}
            {tour.itinerary && (
              <Reveal className="mt-12 border-t border-line pt-12">
                <h2 className="section-title">What to Expect</h2>
                <ol className="mt-8">
                  {tour.itinerary.map((s: NonNullable<Tour["itinerary"]>[number], i: number, all: NonNullable<Tour["itinerary"]>) => (
                    <li key={s.stop} className="relative flex gap-5 pb-8 last:pb-0">
                      {i < all.length - 1 && (
                        <span aria-hidden className="absolute top-10 bottom-0 left-[1.1875rem] w-px bg-line" />
                      )}
                      <span className="tabular grid size-10 shrink-0 place-items-center rounded-full bg-gold font-display font-semibold text-ink">
                        {i + 1}
                      </span>
                      <div className="pt-1.5">
                        <h3 className="text-xl">
                          {s.stop}{" "}
                          <span className="tabular ml-1 align-middle text-sm font-medium font-sans text-ink-muted">
                            {s.duration}
                          </span>
                        </h3>
                        <p className="mt-2 max-w-[68ch] leading-relaxed text-ink-soft">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {/* Meeting point */}
            <Reveal className="mt-12 border-t border-line pt-12">
              <h2 className="section-title">Meeting point</h2>
              <div className="mt-6 grid gap-5 rounded-2xl border border-line bg-white p-5 shadow-card sm:grid-cols-[10rem_minmax(0,1fr)] sm:p-6">
                <img
                  src={tour.meetingPoint.entranceImage}
                  alt={`${tour.meetingPoint.title} meeting point entrance`}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl bg-sand object-cover sm:aspect-square"
                />
                <div className="min-w-0">
                  {meetingLines.map((l: string) => (
                    <p key={l} className="leading-relaxed text-ink-soft first:mt-0 mt-2">
                      {l}
                    </p>
                  ))}
                  <Link to={tour.meetingPointRoute} className="btn btn-secondary btn-sm mt-5">
                    {tour.meetingPoint.title} meeting point <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky booking card (desktop) */}
          <aside className="hidden lg:block" aria-label="Book this tour">
            <div className="sticky top-28">
              <BookingCard tour={tour} />
            </div>
          </aside>
        </div>
      </section>

      {/* OTHER TOURS */}
      <section className="border-t border-line bg-sand/60 py-16 md:py-24">
        <div className="page-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">You might also love</h2>
            <Link to="/tours" className="link-quiet text-sm">
              See all tours
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t, i) => (
              <TourCard key={t.slug} tour={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      {/* Sticky booking bar (mobile + tablet). No blur or transform here: either would trap the
          Book Now language picker (position: fixed) inside this bar. z-[60] keeps the picker
          above the header and the WhatsApp button. */}
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white lg:hidden">
        <div className="page-container flex items-center justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="tabular text-sm text-ink-muted">
              From <span className="font-display text-xl font-semibold text-ink">€{tour.price}</span> / person
            </p>
            <p className="flex items-center gap-1 text-xs font-medium text-success">
              <ShieldCheck className="size-3.5" aria-hidden /> Free cancellation
            </p>
          </div>
          <BookNowButton tour={tour} className="btn btn-primary shrink-0" />
        </div>
      </div>
    </SiteLayout>
  );
}
