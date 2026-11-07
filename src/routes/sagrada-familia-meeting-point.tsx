import { createFileRoute } from "@tanstack/react-router";
import { meetingPointRouteOptions } from "@/components/meeting-point-route";

export const Route = createFileRoute("/sagrada-familia-meeting-point")(
  meetingPointRouteOptions("sagrada-familia"),
);
