import { useRouteContext } from "@tanstack/react-router";
import { SortWorkbench } from "../SortWorkbench/SortWorkbench";
import type { SortPageProps } from "./SortPage.types";

export function SortPage(_props: SortPageProps) {
  const { algorithm } = useRouteContext({ from: "/sort/$algorithm" });
  return <SortWorkbench algorithm={algorithm} />;
}
