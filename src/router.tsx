import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  let started = false;

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // The first render after load must not move the page: a visitor who scrolls before the
    // app starts up would be pulled back to the top. Saved positions are restored before that.
    scrollRestoration: () => {
      if (typeof window === "undefined" || started) return true;
      started = true;
      return false;
    },
    scrollRestorationBehavior: "instant",
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
