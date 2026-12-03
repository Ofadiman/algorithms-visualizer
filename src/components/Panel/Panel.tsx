import type { PanelProps } from "./Panel.types";

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="mb-3 font-display text-lg font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
