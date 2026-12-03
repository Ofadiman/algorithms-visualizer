import { messages } from "./Legend.i18n";
import type { LegendProps } from "./Legend.types";

export function Legend({ items }: LegendProps) {
  return (
    <ul
      aria-label={messages.label}
      className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 bg-[#151a33] px-4 py-3 text-xs font-medium text-slate-200 sm:px-5"
    >
      {items.map(([label, color]) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
          {label}
        </li>
      ))}
    </ul>
  );
}
