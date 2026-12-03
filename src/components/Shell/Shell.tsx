import { HeadContent, Link, Outlet } from "@tanstack/react-router";
import { ArrowUpRight, Cuboid } from "lucide-react";
import { DatasetProvider } from "../SortWorkbench/SortWorkbench.context";
import { messages } from "./Shell.i18n";
import type { ShellProps } from "./Shell.types";

export function Shell(_props: ShellProps) {
  return (
    <DatasetProvider>
      <HeadContent />
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex min-h-17 max-w-[82rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight sm:text-lg"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
              <Cuboid size={21} aria-hidden="true" />
            </span>
            {messages.title}
          </Link>
          <nav aria-label={messages.navigation} className="flex items-center gap-4 sm:gap-6">
            <Link
              to="/"
              className="hidden text-sm font-semibold text-muted hover:text-accent sm:inline"
            >
              {messages.algorithms}
            </Link>
            <a
              className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent"
              href="https://github.com/Ofadiman/algorithms-visualizer"
            >
              {messages.github} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>
      <Outlet />
    </DatasetProvider>
  );
}
