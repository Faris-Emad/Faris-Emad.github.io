import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { projects, site } from "@/lib/site"

export function Work() {
  return (
    <section aria-labelledby="work-title" id="work" className="bg-void/80 px-4 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="work-title" index="03" label="Work" title="Things I've built." />

        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {projects.map((p) => (
            <article
              key={p.name}
              className="reveal group relative flex flex-col justify-between overflow-hidden border border-line bg-night/90 p-6 transition-colors hover:border-hot/60 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="halftone absolute -top-10 -right-10 size-56 rounded-full opacity-70 transition-opacity group-hover:opacity-100"
              />
              <div className="relative">
                <p className="font-mono text-[11px] tracking-[0.3em] text-ink-faint uppercase">
                  {p.year}
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {p.name}
                </h3>
                <p className="mt-5 max-w-xl leading-relaxed text-ink-dim">{p.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.16em] text-hot uppercase">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-10 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-ink/25 px-4 py-2.5 font-mono text-[11px] tracking-[0.22em] text-ink uppercase transition-colors hover:border-hot hover:text-hot"
                  >
                    {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}

          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="reveal group flex min-h-64 flex-col justify-between border border-dashed border-line bg-void/70 p-6 transition-colors hover:border-hot sm:p-9"
          >
            <p className="font-mono text-[11px] tracking-[0.3em] text-ink-faint uppercase">
              Next up
            </p>
            <div>
              <p className="text-2xl leading-snug font-semibold text-ink">
                The next project is on the bench.
              </p>
              <p className="mt-3 leading-relaxed text-ink-dim">
                Everything I'm working on lands on GitHub first.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-hot uppercase">
                <Github className="size-4" aria-hidden="true" /> {site.githubHandle}
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
