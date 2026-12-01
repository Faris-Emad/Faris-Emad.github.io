import { PixelStar } from "@/components/pixel-star"

type Props = { index: string; label: string; title: React.ReactNode; id: string }

export function SectionHeader({ index, label, title, id }: Props) {
  return (
    <header className="reveal mb-12 sm:mb-16">
      <p className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-ink-faint uppercase">
        <span className="text-hot">{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="max-w-3xl text-4xl leading-[1.02] font-semibold tracking-tight text-balance text-ink sm:text-6xl"
      >
        {title}
        <PixelStar className="ml-3 size-4 align-super text-hot sm:size-5" />
      </h2>
    </header>
  )
}
