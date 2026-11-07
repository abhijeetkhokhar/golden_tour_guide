import { notFound } from "@tanstack/react-router";
import { getTourBySlug } from "@/data/tours";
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
      return {
        meta: [
          { title: `${t.meetingPoint.title} Meeting Point — Golden Tour Guide` },
          {
            name: "description",
            content: `Find the meeting point for ${t.title}. Directions, map and entrance details.`,
          },
        ],
      };
    },
    component: function MeetingPointPage() {
      return <MeetingPointDetail tour={getTour()} />;
    },
  };
}
