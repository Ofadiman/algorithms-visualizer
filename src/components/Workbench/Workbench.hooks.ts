import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { isSearchId, isSortId, searches, sorts } from "../../algorithms/catalog";
import type { WorkbenchProps } from "./Workbench.types";

export function useWorkbench(algorithm: WorkbenchProps["algorithm"]) {
  const navigate = useNavigate();
  const heading = useRef<HTMLHeadingElement>(null);
  const sorting = isSortId(algorithm);
  const details = sorting ? sorts[algorithm] : searches[algorithm];

  useEffect(() => {
    if (document.activeElement === document.body) heading.current?.focus({ preventScroll: true });
  }, [algorithm]);

  async function changeAlgorithm(id: string) {
    if (isSortId(id)) await navigate({ to: "/sort/$algorithm", params: { algorithm: id } });
    if (isSearchId(id)) await navigate({ to: "/search/$algorithm", params: { algorithm: id } });

    window.requestAnimationFrame(() => {
      const select = document.querySelector<HTMLSelectElement>("#algorithm-selector");
      const focused = document.activeElement;
      if (
        select?.value === id &&
        (focused === document.body || focused?.id === "algorithm-heading")
      ) {
        select.focus({ preventScroll: true });
      }
    });
  }

  return { heading, sorting, details, changeAlgorithm };
}
