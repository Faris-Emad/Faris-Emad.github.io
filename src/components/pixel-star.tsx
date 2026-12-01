import { cn } from "@/lib/utils"

/** The four-point sparkle from the sky, redrawn on a 7×7 pixel grid. */
export function PixelStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={cn("inline-block size-3 fill-current", className)}
    >
      <path d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1z" />
    </svg>
  )
}
