import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/content/site";
import { SplitWords } from "@/lib/split";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectHero, ProjectVideo } from "./ProjectMedia";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const meta = [
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    { label: "Category", value: project.category },
    { label: "Duration", value: project.duration ?? "n/a" },
  ];

  return (
    <article>
      {/* Hero */}
      <header className="relative pt-28 md:pt-36">
        <div className="gutter">
          <Link href="/#work" className="label inline-flex items-center gap-2 text-mute hover:text-acid">
            <ArrowLeft className="size-3.5" /> All work
          </Link>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <h1 className="font-display text-[clamp(3rem,11vw,11rem)] font-extrabold leading-[0.86] tracking-[-0.05em]">
              <Reveal as="span" className="block"><SplitWords text={project.title} /></Reveal>
            </h1>
            <Reveal className="label mb-4 text-acid" delay={0.3}>{project.category} · {project.year}</Reveal>
          </div>
        </div>
        <ProjectHero project={project} />
      </header>

      {/* Meta + overview */}
      <section className="gutter grid gap-16 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-4">
          <dl className="border-t border-line">
            {meta.map((m) => (
              <div key={m.label} className="flex justify-between gap-6 border-b border-line py-4">
                <dt className="label text-mute">{m.label}</dt>
                <dd className="text-right">{m.value}</dd>
              </div>
            ))}
            <div className="border-b border-line py-4">
              <dt className="label mb-3 text-mute">Services</dt>
              <dd className="flex flex-wrap gap-2">
                {project.services.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</span>)}
              </dd>
            </div>
            <div className="border-b border-line py-4">
              <dt className="label mb-3 text-mute">Software</dt>
              <dd className="flex flex-wrap gap-2">
                {project.software.map((s) => <span key={s} className="rounded-full bg-ink-2 px-3 py-1 text-sm text-mute">{s}</span>)}
              </dd>
            </div>
          </dl>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          <Reveal className="label mb-6 text-acid">Overview</Reveal>
          <Reveal as="p" className="text-2xl leading-snug md:text-4xl md:leading-[1.15]">{project.overview}</Reveal>
        </div>
      </section>

      {/* Film */}
      <section className="gutter" aria-label="Project film">
        <ProjectVideo project={project} />
      </section>

      {/* Process */}
      <section className="gutter py-24 md:py-36">
        <Reveal as="h2" className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
          <SplitWords text="Creative process." />
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {project.process.map((step, n) => (
            <li key={step.title} className="bg-ink p-6 md:p-8">
              <Reveal delay={n * 0.08}>
                <span className="label text-acid">Step {String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-display text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Outcome */}
      <section className="gutter grid gap-10 border-t border-line py-24 md:grid-cols-12 md:py-32">
        <Reveal className="label text-acid md:col-span-4">Final outcome</Reveal>
        <Reveal as="p" className="text-xl leading-relaxed text-fg/90 md:col-span-7 md:col-start-6 md:text-2xl">{project.outcome}</Reveal>
      </section>

      {/* Prev / next */}
      <nav className="grid border-t border-line md:grid-cols-2" aria-label="More projects">
        {[{ p: prev, dir: "Previous" }, { p: next, dir: "Next" }].map(({ p, dir }) => (
          <Link
            key={dir}
            href={`/work/${p.slug}`}
            data-cursor="View project"
            className={`group gutter relative flex flex-col gap-6 overflow-hidden py-14 md:py-20 ${dir === "Next" ? "md:items-end md:border-l md:border-line md:text-right" : ""}`}
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-acid transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100" aria-hidden />
            <span className="label relative inline-flex items-center gap-2 text-mute transition-colors group-hover:text-ink">
              {dir === "Previous" && <ArrowLeft className="size-3.5" />} {dir} project {dir === "Next" && <ArrowRight className="size-3.5" />}
            </span>
            <span className="relative font-display text-4xl font-extrabold tracking-tight transition-colors group-hover:text-ink md:text-6xl">{p.title}</span>
            <span className="label relative text-mute transition-colors group-hover:text-ink/70">{p.category} · {p.year}</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
