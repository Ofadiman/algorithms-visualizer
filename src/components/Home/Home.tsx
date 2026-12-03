import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowDownWideNarrow, ArrowRight, Network } from "lucide-react";
import { useRef } from "react";
import { searches, sorts } from "../../algorithms/catalog";
import { SortPreview } from "../SortPreview/SortPreview";
import { messages } from "./Home.i18n";
import type { HomeProps } from "./Home.types";

const algorithmGroups = [
  {
    title: messages.sorting,
    description: messages.sortingDescription,
    icon: ArrowDownWideNarrow,
    iconStyle: "bg-[#eeedff] text-[#514ad7]",
    algorithms: sorts,
    route: "/sort/$algorithm",
  },
  {
    title: messages.searching,
    description: messages.searchingDescription,
    icon: Network,
    iconStyle: "bg-[#e4f7f3] text-[#127e71]",
    algorithms: searches,
    route: "/search/$algorithm",
  },
] as const;

export function Home(_props: HomeProps) {
  const catalog = useRef<HTMLElement>(null);

  return (
    <main className="mx-auto max-w-[82rem] px-5 pb-14 sm:px-8 lg:px-12">
      <section className="grid items-center gap-8 pt-10 pb-11 sm:pt-14 sm:pb-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <h1 className="max-w-xl font-display text-[clamp(3.3rem,6vw,5.4rem)] leading-[0.99] font-bold tracking-[-0.077em]">
            {messages.headingStart} <span className="text-accent">{messages.headingAccent}</span>{" "}
            {messages.headingEnd}
          </h1>
          <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-muted sm:text-lg">
            {messages.description}
          </p>
          <button
            className="mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-accent-dark"
            onClick={() => {
              catalog.current?.focus({ preventScroll: true });
              catalog.current?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              });
            }}
            type="button"
          >
            {messages.explore} <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
        <SortPreview />
      </section>
      <section
        ref={catalog}
        tabIndex={-1}
        aria-labelledby="catalog-title"
        className="scroll-mt-5 border-t border-line pt-8 outline-none"
      >
        <h2
          id="catalog-title"
          className="mb-5 font-display text-3xl font-bold tracking-[-0.05em] sm:text-4xl"
        >
          {messages.algorithms}
        </h2>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          {algorithmGroups.map(
            ({ title, description, icon: Icon, iconStyle, algorithms, route }) => (
              <section
                key={title}
                className="overflow-hidden rounded-[1.3rem] border border-line bg-white"
              >
                <div className="flex items-center gap-3.5 px-5 py-4 sm:px-6">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-xl ${iconStyle}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl leading-tight font-bold tracking-tight">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">{description}</p>
                  </div>
                </div>
                <ul className="divide-y divide-line border-t border-line">
                  {Object.entries(algorithms).map(([algorithm, item]) => (
                    <li key={algorithm}>
                      <Link
                        to={route}
                        params={{ algorithm }}
                        className="group flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-paper sm:px-6"
                      >
                        <div className="min-w-0">
                          <h4 className="font-semibold text-ink group-hover:text-accent">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 text-sm leading-snug text-muted">{item.summary}</p>
                        </div>
                        <ArrowRight size={17} className="shrink-0 text-accent" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ),
          )}
        </div>
      </section>
    </main>
  );
}
