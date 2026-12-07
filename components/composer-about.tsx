import Image from "next/image"

export function ComposerAbout() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.7fr_0.8fr_1.2fr] md:items-center md:gap-10">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">About</p>
          <h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground">Tymar Miles</h2>
        </div>
        <div className="relative aspect-[3/4] max-h-[28rem] overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src="/images/design-mode/1000005841.jpg"
            alt="Portrait of composer Tymar Miles"
            fill
            sizes="(max-width: 768px) 100vw, 30vw"
            className="object-cover object-center"
          />
        </div>
        <p className="max-w-2xl border-t border-border pt-5 text-base leading-relaxed text-muted-foreground md:border-t-0 md:border-l md:pl-8 md:pt-0 sm:text-lg">
          Tymar Miles is a composer. His public work includes <span className="text-foreground">Lunareth</span>, a modern cinematic orchestral score, and an IMDb composer credit on <span className="text-foreground">Narc</span> (2026).
        </p>
      </div>
    </section>
  )
}
