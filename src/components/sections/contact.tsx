import * as React from "react"
import { Check, Copy, Github, Mail } from "lucide-react"
import { SectionHeader } from "@/components/section-header"
import { site } from "@/lib/site"

export function Contact() {
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section
      aria-labelledby="contact-title"
      id="contact"
      className="relative overflow-hidden border-t border-line bg-void/80 px-4 py-24 sm:px-10 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="halftone absolute inset-x-0 bottom-0 h-72 opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader id="contact-title" index="04" label="Contact" title="Say hello." />

        <div className="reveal">
          <p className="max-w-xl text-lg leading-relaxed text-ink-dim">
            Internship, a project you want help with, or a question about something on this page.
            Email is the quickest way to reach me.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-10 block w-fit max-w-full text-[clamp(1.4rem,5.6vw,4.5rem)] leading-tight font-semibold tracking-tight break-all text-ink decoration-hot decoration-2 underline-offset-8 transition-colors hover:text-hot hover:underline"
          >
            {site.email}
          </a>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 bg-hot px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.22em] text-void uppercase transition-colors hover:bg-ink"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3 font-mono text-[11px] tracking-[0.22em] text-ink uppercase transition-colors hover:border-hot hover:text-hot"
            >
              <Mail className="size-3.5" aria-hidden="true" /> Open mail
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3 font-mono text-[11px] tracking-[0.22em] text-ink uppercase transition-colors hover:border-hot hover:text-hot"
            >
              <Github className="size-3.5" aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
