export function ServicesOverview() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">Services</p>
          <h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground">Scoring</h2>
        </div>
        <div className="max-w-2xl border-t border-border pt-5 md:border-t-0 md:border-l md:pl-8 md:pt-0">
          <h3 className="text-xl font-medium text-foreground">Original cinematic music composition</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The featured work is described as a modern cinematic orchestral score for film, games, and TV.
          </p>
        </div>
      </div>
    </section>
  )
}
