export function ComposerAbout() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">About</p>
          <h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground">Tymar Miles</h2>
        </div>
        <p className="max-w-2xl border-t border-border pt-5 text-base leading-relaxed text-muted-foreground md:border-t-0 md:border-l md:pl-8 md:pt-0 sm:text-lg">
          Tymar Miles is a composer. His public work includes <span className="text-foreground">Lunareth</span>, a modern cinematic orchestral score, and an IMDb composer credit on <span className="text-foreground">Narc</span> (2026).
        </p>
      </div>
    </section>
  )
}
