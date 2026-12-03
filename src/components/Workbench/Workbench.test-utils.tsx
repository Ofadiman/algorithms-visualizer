import { render } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { isSortId, isSearchId } from "../../algorithms/catalog";
import { DatasetProvider } from "../SortWorkbench/SortWorkbench.context";

export function renderWithRouter(element: ReactNode, path = "/") {
  const root = createRootRoute({ component: () => <DatasetProvider>{element}</DatasetProvider> });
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
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  return { ...render(<RouterProvider router={router} />), router };
}
