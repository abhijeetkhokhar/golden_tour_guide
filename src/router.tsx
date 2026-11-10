import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Old WordPress URLs end in "/" (e.g. /about-us/) — keep them identical for Google.
    trailingSlash: "always",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
