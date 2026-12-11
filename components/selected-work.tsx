import Image from "next/image"
import { Content } from "v0-cms/react"
import { ArrowUpRight } from "lucide-react"

type WorkItem = {
  slug: string
  title: string
  shortTitle: string
  kind: "featured-score" | "imdb-credit"
  format?: string
  year?: string
  role?: string
  videoId?: string
  videoUrl?: string
  imdbUrl?: string
  body: string
}

type SelectedWorkProps = {
  projects: WorkItem[]
  playlistUrl: string
}

export function SelectedWork({ projects, playlistUrl }: SelectedWorkProps) {
  return (
    <section id="selected-work" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">Selected work</p>
            <h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">Scores &amp; credits</h2>
          </div>
          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Listen to more music from the CINDARA – Ariladia Original Series playlist on YouTube"
            className="group flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/70 sm:w-auto sm:flex-row"
          >
            <div className="relative aspect-video w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-24 sm:w-36">
              <Image
                src="https://i.ytimg.com/vi/e2Y2tjEsBr0/hqdefault.jpg"
                alt=""
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, 144px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">More music · 10 videos</span>
              <span className="text-sm font-medium leading-snug text-foreground">CINDARA – Ariladia Original Series</span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                Listen on YouTube <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {projects.map((project, index) => {
            const href = project.videoUrl ?? project.imdbUrl
            const isCredit = project.kind === "imdb-credit"

            return (
              <article key={project.slug} className="border-t border-border py-6 sm:py-7">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
                      {isCredit ? "IMDb credit" : "Original score"}
                    </p>
                    <h3 className="text-xl font-medium tracking-tight text-foreground">{project.shortTitle}</h3>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {[project.format, project.role, project.year].filter(Boolean).join(" · ")}
                </p>
                <div className="cms-copy mt-4 text-sm leading-relaxed text-muted-foreground">
                  <Content markdown={project.body} />
                </div>
                {href && (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary">
                    {isCredit ? "View on IMDb" : "Watch on YouTube"}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
