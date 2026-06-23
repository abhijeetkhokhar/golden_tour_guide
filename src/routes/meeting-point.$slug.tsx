import { createFileRoute, notFound } from "@tanstack/react-router";
import { getTourBySlug, type Tour } from "@/data/tours";
import { MeetingPointDetail } from "@/components/MeetingPointDetail";

export const Route = createFileRoute("/meeting-point/$slug")({
  loader: ({ params }): { tour: Tour } => {
    const tour = getTourBySlug(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.tour;
    if (!t) return { meta: [{ title: "Meeting Point — Golden Tour Guide" }] };
    return {
      meta: [
        { title: `${t.shortTitle} Meeting Point — Golden Tour Guide` },
        {
          name: "description",
          content: `Find the meeting point for ${t.title}. Directions, map and entrance details.`,
        },
      ],
    };
  },
  component: MeetingPointSlug,
});

function MeetingPointSlug() {
  const { tour } = Route.useLoaderData();
  return <MeetingPointDetail tour={tour} />;
}
