import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { Content } from "v0-cms/react"

type PortfolioHeroProps = {
  title: string
  description: string
  artworkUrl: string
  seriesUrl: string
}

export function PortfolioHero({ title, description, artworkUrl, seriesUrl }: PortfolioHeroProps) {
  return (
    <section id="home" className="scroll-mt-24 border-b border-border/70">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-28">
        <div className="max-w-xl">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            Featured Series <span className="px-2 text-muted-foreground">/</span> Ariladia Original
          </p>
          <h1 className="text-balance text-5xl font-medium leading-[1.04] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <Content markdown={description} className="cms-copy mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg" />
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href={seriesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Watch the Series <ArrowUpRight className="size-5" aria-hidden="true" />
            </a>
            <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground transition-colors hover:text-primary">
              More music <ArrowDownRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={artworkUrl}
            alt="CINDARA series artwork featuring three characters against a city skyline."
            fill
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
