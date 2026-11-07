import { createFileRoute } from "@tanstack/react-router";
import { meetingPointRouteOptions } from "@/components/meeting-point-route";

export const Route = createFileRoute("/royal-palace-meeting-point")(
  meetingPointRouteOptions("royal-palace-madrid"),
);
