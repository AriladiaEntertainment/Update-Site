import { Content } from "v0-cms/react"
import Image from "next/image"

type ComposerAboutProps = {
  biography: string
}

export function ComposerAbout({ biography }: ComposerAboutProps) {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-12">
        <div className="relative mx-auto aspect-[3/4] max-h-[28rem] w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card md:mx-0">
          <Image
            src="/images/design-mode/1000005841.jpg"
            alt="Portrait of composer Tymar Miles"
            fill
            sizes="(max-width: 768px) 100vw, 35vw"
            className="object-cover object-center"
          />
        </div>
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">About</p>
          <h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground">Tymar Miles</h2>
          <Content
            markdown={biography}
            className="cms-copy mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base"
          />
        </div>
      </div>
    </section>
  )
}
