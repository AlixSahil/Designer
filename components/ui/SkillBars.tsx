import { skills } from "@/content/site";

/** Proficiency bars (values from content/site.ts). Bars fill in when scrolled into view. */
export function SkillBars() {
  if (skills.length === 0) return null;
  return (
    <ul data-bars className="mt-10 space-y-5" aria-label="Software proficiency">
      {skills.map((s, i) => (
        <li key={s.name}>
          <div className="flex items-baseline justify-between font-display text-lg">
            <span>{s.name}</span>
            <span className="tabular-nums">{s.level}%</span>
          </div>
          <div
            className="mt-2 h-3.5 overflow-hidden rounded-full border-[1.5px] border-fg bg-ink-2"
            role="meter"
            aria-label={s.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={s.level}
          >
            <div
              className="bar-fill h-full rounded-r-full border-r-[1.5px] border-fg"
              style={{ ["--w" as string]: `${s.level}%`, ["--d" as string]: `${i * 0.12}s`, background: s.fill }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
