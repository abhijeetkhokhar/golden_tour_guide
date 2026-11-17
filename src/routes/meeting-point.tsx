import { pageHead } from "@/lib/seo";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/meeting-point")({
  head: () => ({
    ...pageHead({
      path: "/meeting-point",
      breadcrumb: "All Meeting Points",
      title: "All Meeting Points",
      description:
        "Find the exact meeting point for your Golden Tour Guide tour. Locations, maps and photos for our Barcelona and Madrid meeting points.",
    }),
  }),
  component: MeetingPointLayout,
});

function MeetingPointLayout() {
  return <Outlet />;
}
