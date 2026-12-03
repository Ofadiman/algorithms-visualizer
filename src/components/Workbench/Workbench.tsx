import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { searches, sorts } from "../../algorithms/catalog";
import { selectStyle } from "./Workbench.constants";
import { useWorkbench } from "./Workbench.hooks";
import { messages } from "./Workbench.i18n";
import type { WorkbenchProps } from "./Workbench.types";

export function Workbench({ algorithm, children }: WorkbenchProps) {
  const { heading, sorting, details, changeAlgorithm } = useWorkbench(algorithm);
  return (
    <main className="mx-auto max-w-[82rem] px-5 pt-6 pb-12 sm:px-8 lg:px-12">
      <nav
        aria-label={messages.breadcrumb}
        className="mb-4 flex items-center gap-2 text-sm font-medium text-muted"
      >
        <Link to="/" className="hover:text-accent">
          {messages.algorithms}
        </Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{sorting ? messages.sorting : messages.searching}</span>
      </nav>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <h1
            id="algorithm-heading"
            ref={heading}
            tabIndex={-1}
            className="focus-visible:outline-none font-display text-4xl leading-tight font-bold tracking-[-0.05em] sm:text-5xl"
          >
            {details.name}
          </h1>
          <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-muted">{details.summary}</p>
        </div>
        <label className="flex w-full flex-col gap-1 text-sm font-semibold text-muted sm:w-auto">
          {messages.algorithm}
          <select
            id="algorithm-selector"
            className={`${selectStyle} min-w-44`}
            value={algorithm}
            onChange={(event) => void changeAlgorithm(event.currentTarget.value)}
          >
            <optgroup label={messages.sorting}>
              {Object.entries(sorts).map(([id, item]) => (
                <option key={id} value={id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
            <optgroup label={messages.searching}>
              {Object.entries(searches).map(([id, item]) => (
                <option key={id} value={id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>
      {children}
    </main>
  );
}
