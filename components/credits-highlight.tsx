import { ArrowUpRight } from "lucide-react"

const imdbProfile = "https://www.imdb.com/name/nm18059477/"

export function CreditsHighlight() {
  return (
    <section id="credits" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 sm:px-8 sm:py-20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">Selected credit</p>
          <h2 className="text-2xl font-medium tracking-tight text-foreground">Narc <span className="text-muted-foreground">(2026)</span></h2>
          <p className="mt-2 text-sm text-muted-foreground">Short film · Composer</p>
        </div>
        <a
          href={imdbProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm text-foreground transition-colors hover:border-primary/70 hover:text-primary"
        >
          View Tymar Miles on IMDb <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
