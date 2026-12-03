import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "../src/styles.css";

import { definePreview } from "@storybook/react-vite";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { isSortId, isSearchId } from "../src/algorithms/catalog";
import { DatasetProvider } from "../src/components/SortWorkbench/SortWorkbench.context";

export default definePreview({
  addons: [],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story, context) => {
      const root = createRootRoute({
        component: () => (
          <DatasetProvider>
            <Story />
          </DatasetProvider>
        ),
      });
      const home = createRoute({ getParentRoute: () => root, path: "/" });
      const sorting = createRoute({
        getParentRoute: () => root,
        path: "/sort/$algorithm",
        beforeLoad: ({ params }) => ({
          algorithm: isSortId(params.algorithm) ? params.algorithm : "bubble-sort",
        }),
      });
      const searching = createRoute({
        getParentRoute: () => root,
        path: "/search/$algorithm",
        beforeLoad: ({ params }) => ({
          algorithm: isSearchId(params.algorithm) ? params.algorithm : "dijkstra",
        }),
      });
      const router = createRouter({
        routeTree: root.addChildren([home, sorting, searching]),
        history: createMemoryHistory({ initialEntries: [context.parameters.routerPath ?? "/"] }),
      });
      return <RouterProvider router={router} />;
    },
  ],
});
