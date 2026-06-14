import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/meeting-point")({
  head: () => ({
    meta: [
      { title: "Meeting Points — Golden Tour Guide" },
      {
        name: "description",
        content:
          "Find the exact meeting point for your Golden Tour Guide tour. Locations, maps and details for Barcelona and Madrid meeting points.",
      },
      { property: "og:title", content: "Meeting Points — Golden Tour Guide" },
      {
        property: "og:description",
        content: "Tour meeting point locations in Barcelona and Madrid.",
      },
    ],
  }),
  component: MeetingPointLayout,
});

function MeetingPointLayout() {
  return <Outlet />;
}
