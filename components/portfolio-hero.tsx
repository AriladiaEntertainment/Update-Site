import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { FeaturedVideo } from "@/components/featured-video"

type PortfolioHeroProps = {
  videoId: string
  videoTitle: string
  videoDescription: string
}

export function PortfolioHero({ videoId, videoTitle, videoDescription }: PortfolioHeroProps) {
  return (
    <section id="home" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:py-28">
        <div className="max-w-xl">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            Ariladia Entertainment <span className="px-2 text-muted-foreground">/</span> Composer Tymar Miles
          </p>
          <h1 className="text-balance text-5xl font-medium leading-[1.04] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
            Original music for the screen.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cinematic orchestral scoring for Film, Games &amp; TV.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="#inquire"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Inquire About a Project <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground transition-colors hover:text-primary">
              View Selected Work <ArrowDownRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-10 border-l border-primary/70 pl-4 text-sm leading-relaxed text-muted-foreground">
            IMDb composer credit: <span className="text-foreground">Narc</span> (2026)
          </p>
        </div>
        <FeaturedVideo videoId={videoId} title={videoTitle} description={videoDescription} />
      </div>
    </section>
  )
}
