import HalftoneNebula, { type NebulaParams } from "@/components/ui/halftone-nebula"
import { PixelStar } from "@/components/pixel-star"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Stack } from "@/components/sections/stack"
import { Work } from "@/components/sections/work"
import { useReveal } from "@/hooks/use-reveal"
import { site } from "@/lib/site"

// Planet tucked into the upper right, clear of the name in the lower left.
const SKY: Partial<NebulaParams> = { planetX: 0.8, planetY: 0.74, bandOffset: 0.3 }

export default function App() {
  useReveal()

  return (
    <div id="top" className="relative min-h-svh bg-void text-ink">
      {/* The sky, pinned behind the whole page and always moving. */}
      <div aria-hidden="true" className="fixed inset-0 z-0">
        <HalftoneNebula
          params={SKY}
          height="100%"
          listenOn="window"
          alwaysAnimate
          maxDpr={1.25}
          fps={30}
        />
      </div>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-hot focus:px-4 focus:py-2 focus:text-void"
      >
        Skip to content
      </a>

      <div className="relative z-10">
        <Hero />

        <main>
          <About />
          <Stack />
          <Work />
          <Contact />
        </main>

        <footer className="border-t border-line bg-void/90 px-4 py-8 sm:px-10">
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
    </div>
  )
}
