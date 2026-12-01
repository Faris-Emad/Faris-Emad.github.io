import { ArrowDown, ArrowUpRight } from "lucide-react"
import HalftoneNebula, { type NebulaParams } from "@/components/ui/halftone-nebula"
import { PixelStar } from "@/components/pixel-star"
import { nav, site } from "@/lib/site"

// Planet tucked into the upper right, clear of the name in the lower left.
const SKY: Partial<NebulaParams> = { planetX: 0.8, planetY: 0.74, bandOffset: 0.3 }

export function Hero() {
  return (
    <HalftoneNebula params={SKY} height="100svh" className="min-h-[600px]">
      {/* Legibility wash behind the type; the sky stays untouched up top. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-void via-void/70 to-transparent"
      />

      <div className="relative flex h-full flex-col justify-between px-4 py-5 sm:px-10 sm:py-8">
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.24em] uppercase">
          <a
            href="#top"
            className="pointer-events-auto flex items-center gap-2.5 text-ink transition-colors hover:text-hot"
          >
            <span className="grid size-7 place-items-center bg-hot text-[10px] font-bold tracking-normal text-void">
              FE
            </span>
            <span className="hidden sm:inline">{site.name}</span>
          </a>
          <nav aria-label="Primary">
            <ul className="flex gap-4 sm:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="pointer-events-auto text-ink/70 transition-colors hover:text-hot"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-end justify-between gap-10">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2.5 bg-void/75 px-2.5 py-1.5 font-mono text-[11px] tracking-[0.3em] text-ink uppercase backdrop-blur-sm">
              <PixelStar className="text-hot" />
              {site.role}
            </p>
            <h1 className="text-[clamp(3.25rem,12vw,9.5rem)] leading-[0.86] font-bold tracking-[-0.04em] text-ink">
              Faris
              <br />
              ImadElden<span className="text-hot">.</span>
            </h1>
            <p
              lang="ar"
              dir="rtl"
              className="mt-4 w-fit font-arabic text-lg text-ink-dim sm:text-xl"
            >
              {site.nameAr}
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
              I study software engineering and build for the web on the side: React on the front,
              Node and a database behind it. This page is where the work goes as it ships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="pointer-events-auto inline-flex items-center gap-2 bg-hot px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.22em] text-void uppercase transition-colors hover:bg-ink"
              >
                See the work <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="pointer-events-auto inline-flex items-center gap-2 border border-ink/30 bg-void/40 px-5 py-3 font-mono text-[11px] tracking-[0.22em] text-ink uppercase backdrop-blur-sm transition-colors hover:border-hot hover:text-hot"
              >
                Email me <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="hidden max-w-[14rem] text-right font-mono text-[10px] leading-relaxed tracking-[0.22em] text-ink/45 uppercase lg:block">
            Move to light the gas.
            <br />
            Click to hang a star.
          </p>
        </div>
      </div>
    </HalftoneNebula>
  )
}
