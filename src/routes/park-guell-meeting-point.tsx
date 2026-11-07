import { createFileRoute } from "@tanstack/react-router";
import { meetingPointRouteOptions } from "@/components/meeting-point-route";

export const Route = createFileRoute("/park-guell-meeting-point")(
  meetingPointRouteOptions("park-guell"),
);
