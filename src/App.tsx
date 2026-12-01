import { PixelStar } from "@/components/pixel-star"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Stack } from "@/components/sections/stack"
import { Work } from "@/components/sections/work"
import { useReveal } from "@/hooks/use-reveal"
import { site } from "@/lib/site"

export default function App() {
  useReveal()

  return (
    <div id="top" className="min-h-svh bg-void text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-hot focus:px-4 focus:py-2 focus:text-void"
      >
        Skip to content
      </a>

      <Hero />

      <main>
        <About />
        <Stack />
        <Work />
        <Contact />
      </main>

      <footer className="border-t border-line px-4 py-8 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-faint uppercase sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <PixelStar className="size-2.5 text-hot" />© {new Date().getFullYear()} {site.name}
          </p>
          <p>React · TypeScript · Tailwind · WebGL2</p>
          <a href="#top" className="transition-colors hover:text-hot">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
