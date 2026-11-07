import { createFileRoute } from "@tanstack/react-router";
import { meetingPointRouteOptions } from "@/components/meeting-point-route";

export const Route = createFileRoute("/bcn-walking-tour-meeting-point")(
  meetingPointRouteOptions("barcelona-walking-tour"),
);
