import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { MeetingPointPromo } from "@/components/MeetingPointPromo";
import { ValueProps } from "@/components/ValueProps";
import { HomeHero } from "@/components/HomeHero";
import { TourCard } from "@/components/TourCard";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { StatsBand } from "@/components/StatsBand";
import { tours } from "@/data/tours";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = pageHead({
      path: "/",
      type: "website",
      title: "Golden Tour Guide - Award’s: Travelers’ Choice Agency",
      description:
        "Embark on unforgettable adventures with Golden Tour Guide. Book your guided tours now and turn your travel dreams into reality.",
    });
    return {
      ...seo,
      meta: [
        ...seo.meta,
        // ChatGPT business profile verification (homepage only).
        {
          name: "business-profile-verification",
          content: "Yk4C-P4VhYeWk-mBE-X_Im98LxLwsNi_b9w_XAS0qZw",
        },
      ],
    };
  },
  component: HomePage,
});


function HomePage() {
  return (
    <SiteLayout>
      <HomeHero />

      {/* The four booking promises, right under the finder */}
      <section className="pt-12 md:pt-14">
        <div className="page-container">
          <ValueProps />
        </div>
      </section>

      {/* FEATURED TOURS */}
      <section className="py-16 md:py-24">
        <div className="page-container">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">Most-loved experiences in Spain.</h2>
            <Link to="/tours" className="link-quiet text-sm">
              View all tours
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((t, i) => (
              <TourCard key={t.slug} tour={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      <Testimonials />

      {/* Help for travellers who have already booked */}
      <section>
        <div className="page-container">
          <MeetingPointPromo />
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
