import { notFound } from "@tanstack/react-router";
import { getTourBySlug } from "@/data/tours";
import { pageHead } from "@/lib/seo";
import { MeetingPointDetail } from "@/components/MeetingPointDetail";

// Shared options for the per-tour meeting point routes
// (e.g. /park-guell-meeting-point), which mirror the live site's URLs.
export function meetingPointRouteOptions(tourSlug: string) {
  const getTour = () => {
    const tour = getTourBySlug(tourSlug);
    if (!tour) throw notFound();
    return tour;
  };

  return {
    loader: () => ({ tour: getTour() }),
    head: () => {
      const t = getTourBySlug(tourSlug);
      if (!t) return { meta: [{ title: "Meeting Point — Golden Tour Guide" }] };
      return pageHead({
        path: t.meetingPointRoute,
        title: t.meetingPoint.seoTitle,
        description: t.meetingPoint.seoDescription,
        image: t.meetingPoint.entranceImage,
        breadcrumb: t.meetingPoint.seoTitle,
      });
    },
    component: function MeetingPointPage() {
      return <MeetingPointDetail tour={getTour()} />;
    },
  };
}
