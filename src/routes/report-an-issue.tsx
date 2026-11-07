import { createFileRoute, redirect } from "@tanstack/react-router";

// The live site has /report-an-issue/; send visitors to the contact page.
export const Route = createFileRoute("/report-an-issue")({
  beforeLoad: () => {
    throw redirect({ to: "/contact-us", statusCode: 301 });
  },
});
