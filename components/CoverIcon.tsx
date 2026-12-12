import type { CoverIcon as IconName } from "@/lib/coverTheme";
import { LOGO_BLADES } from "@/lib/logo";

/** Ícones de traço das seções (viewBox 24), desenhados para a capa ilustrada e os selos. */
const PATHS: Record<Exclude<IconName, "blades">, string[]> = {
  bag: ["M5 8h14l-1.2 12H6.2L5 8Z", "M9 8V6.5a3 3 0 0 1 6 0V8"],
  scale: ["M12 4v16", "M7 20h10", "M4 7h16", "M6.5 7 4 13a3 3 0 0 0 5 0L6.5 7Z", "M17.5 7 15 13a3 3 0 0 0 5 0l-2.5-6Z"],
  sprout: ["M12 20v-8", "M12 12c0-3.5-2.5-6-7-6 0 3.5 2.5 6 7 6Z", "M12 14c0-3 2-5.5 6.5-5.5 0 3-2 5.5-6.5 5.5Z", "M7 20h10"],
  drop: ["M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z", "M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"],
  bug: ["M9 7.5a3 3 0 0 1 6 0", "M8 10h8v4a4 4 0 0 1-8 0v-4Z", "M12 10v8", "M4 9l4 2", "M20 9l-4 2", "M4 16l4-1.5", "M20 16l-4-1.5"],
  turf: ["M3 19h18", "M5 19v-5", "M8 19v-7", "M11 19v-5", "M14 19v-7", "M17 19v-5", "M20 19v-7"],
  tree: ["M12 21v-6", "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z", "M8 21h8"],
  bulb: ["M9 17h6", "M10 20.5h4", "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"],
};

export function CoverIcon({ name, className, strokeWidth = 1.6 }: { name: IconName; className?: string; strokeWidth?: number }) {
  if (name === "blades") {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
        {LOGO_BLADES.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
