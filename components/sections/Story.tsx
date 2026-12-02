import { capabilities, story } from "@/content/site";
import { Words } from "@/components/ui/Words";
import { Pill } from "@/components/ui/Pill";
import { SkillBars } from "@/components/ui/SkillBars";
import { CapIcon } from "@/components/ui/CapIcon";
import { MotionLines, Sparkle } from "@/components/ui/Doodles";

/** Short about: a few lines of story beside the capability pills. */
export function Story() {
  return (
    <section id="about" className="gutter pt-24 md:pt-36" aria-labelledby="about-title">
      <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <div className="md:col-span-6">
          <div data-reveal><Pill>About</Pill></div>
          <h2 id="about-title" data-words className="relative mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            <Words text={story.heading} />
            <span aria-hidden className="bob absolute -right-2 -top-6 hidden md:block" style={{ ["--r" as string]: "-10deg" }}><Sparkle className="size-10 text-fg" fill="#C9A2FF" /></span>
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ ["--d" as string]: "0.15s" }}>{story.text}</p>
          <SkillBars />
        </div>

        <div className="md:col-span-6 md:pl-6">
          <h3 data-reveal className="flex items-center gap-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] tracking-[-0.04em]"><span><span className="font-light">My</span> <span className="font-bold">capabilities</span></span> <MotionLines className="size-8 text-mute" /></h3>
          <ul className="mt-6 flex flex-wrap gap-3">
            {capabilities.map((c, i) => (
              <li key={c.title} data-reveal style={{ ["--d" as string]: `${0.1 + i * 0.06}s` }}>
                <span className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2 px-5 py-3.5 font-display text-base font-medium transition-[transform,border-color,background-color] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1 hover:border-fg/40 md:px-6 md:py-4 md:text-lg">
                  <CapIcon name={c.icon} className="size-5 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-[20deg] group-hover:scale-125" />
                  {c.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
