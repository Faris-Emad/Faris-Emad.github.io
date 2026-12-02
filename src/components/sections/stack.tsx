import { SectionHeader } from "@/components/section-header"
import { stack } from "@/lib/site"

export function Stack() {
  return (
    <section
      aria-labelledby="stack-title"
      id="stack"
      className="relative overflow-hidden border-y border-line bg-night/85 px-4 py-24 sm:px-10 sm:py-36"
    >
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-x-0 top-0 h-64 opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader id="stack-title" index="02" label="Stack" title="What I write with." />

        <dl className="reveal border-t border-line">
          {stack.map((row) => (
            <div
              key={row.group}
              className="grid gap-4 border-b border-line py-6 sm:grid-cols-[12rem_1fr] sm:items-center sm:py-7"
            >
              <dt className="font-mono text-[11px] tracking-[0.3em] text-ink-faint uppercase">
                {row.group}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <span
                    key={item}
                    className="border border-line bg-void/90 px-3.5 py-2 text-[15px] text-ink transition-colors hover:border-hot hover:text-hot"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
