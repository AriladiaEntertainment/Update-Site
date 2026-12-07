"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight, Play } from "lucide-react"

type FeaturedVideoProps = {
  videoId: string
  title: string
  description: string
}

export function FeaturedVideo({ videoId, title, description }: FeaturedVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoUrl = `https://youtu.be/${videoId}`

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_100px_rgba(0,0,0,0.36)]">
      <div className="relative aspect-video overflow-hidden bg-muted">
        {isPlaying ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="group absolute inset-0 flex size-full items-center justify-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${title}`}
          >
            <Image
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
              alt=""
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <span className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25" />
            <span className="relative flex size-16 items-center justify-center rounded-full border border-white/70 bg-black/35 text-white backdrop-blur-sm transition-transform group-hover:scale-105 sm:size-20">
              <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="max-w-xl">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary">Featured score</p>
          <h2 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
        >
          Watch on YouTube <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
