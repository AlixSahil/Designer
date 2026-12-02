import { services, testimonials, tools } from "@/content/site";
import { SectionHead } from "@/components/ui/SectionHead";

/** Big interactive type list; tools and testimonials appear only when filled in. */
export function Capabilities() {
  return (
    <section className="gutter pt-28 md:pt-44" aria-labelledby="capabilities">
      <SectionHead id="capabilities" index="(06)" label="Capabilities" title="What I do." />
      <ul className="mt-12 border-t border-line md:mt-16">
        {services.map((s, i) => (
          <li key={s.title} data-reveal style={{ ["--d" as string]: `${i * 0.05}s` }}>
            <div className="group relative grid grid-cols-12 items-baseline gap-4 overflow-hidden border-b border-line py-6 md:py-8">
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-ink-2 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100" />
              <span className="label relative col-span-2 text-mute transition-colors group-hover:text-accent md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative col-span-10 font-display text-[clamp(1.9rem,5.2vw,4.5rem)] font-bold leading-none tracking-[-0.04em] transition-[transform,letter-spacing] duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 group-hover:tracking-[-0.055em] md:col-span-6">
                {s.title}
              </h3>
              <p className="relative col-span-10 col-start-3 text-mute transition-colors duration-500 group-hover:text-fg md:col-span-4 md:col-start-8">{s.description}</p>
              <span aria-hidden className="relative hidden justify-self-end font-display text-3xl text-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-accent md:col-span-1 md:block">+</span>
            </div>
          </li>
        ))}
      </ul>

      {tools.length > 0 && (
        <div className="mt-20">
          <p data-reveal className="label text-mute">Toolbox</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {tools.map((t, i) => (
              <li key={t.name} data-reveal style={{ ["--d" as string]: `${i * 0.05}s` }} className="group flex items-center gap-3 rounded-full border border-line py-2 pl-2 pr-5 transition-colors hover:border-fg">
                <span className="flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-bold transition-transform duration-500 group-hover:-rotate-12" style={{ color: t.color, background: `${t.color}1f`, boxShadow: `inset 0 0 0 1px ${t.color}55` }} aria-hidden>{t.short}</span>
                <span className="font-display font-medium">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {testimonials.length > 0 && (
        <div className="mt-24 space-y-16">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 10)} data-reveal className="grid gap-6 md:grid-cols-12">
              <span aria-hidden className="font-display text-8xl leading-[0.6] text-accent md:col-span-1">&ldquo;</span>
              <div className="md:col-span-10">
                <blockquote className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">{t.quote}</blockquote>
                <figcaption className="label mt-6 text-mute">{t.name} · {t.company}{t.project ? ` · ${t.project}` : ""}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
