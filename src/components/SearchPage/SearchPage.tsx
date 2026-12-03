import { useRouteContext } from "@tanstack/react-router";
import { SearchWorkbench } from "../SearchWorkbench/SearchWorkbench";
import type { SearchPageProps } from "./SearchPage.types";

export function SearchPage(_props: SearchPageProps) {
  const { algorithm } = useRouteContext({ from: "/search/$algorithm" });
  return <SearchWorkbench algorithm={algorithm} />;
}
