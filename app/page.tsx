import { ComposerAbout } from "@/components/composer-about"
import { CreditsHighlight } from "@/components/credits-highlight"
import { PortfolioHero } from "@/components/portfolio-hero"
import { ProjectInquiry } from "@/components/project-inquiry"
import { SelectedWork } from "@/components/selected-work"
import { ServicesOverview } from "@/components/services-overview"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { cms } from "@/lib/cms"

const playlistUrl = "https://www.youtube.com/playlist?list=PL9ut2XuK8-lF9nJlgDFzYnNEpmyHle5VL"

export default async function Home() {
  const [entries, biography] = await Promise.all([
    cms.getEntries("selected-work"),
    cms.getEntry("about", "composer"),
  ])
  const projects = entries
    .filter((entry) => entry.data.status === "published")
    .sort((first, second) => first.data.order - second.data.order)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.data.title,
      shortTitle: entry.data.shortTitle,
      kind: entry.data.kind,
      format: entry.data.format,
      year: entry.data.year,
      role: entry.data.role,
      videoId: entry.data.videoId,
      videoUrl: entry.data.videoUrl,
      imdbUrl: entry.data.imdbUrl,
      body: entry.body,
    }))
  const featured = projects.find((project) => project.kind === "featured-score" && project.videoId)

  if (!featured?.videoId) {
    throw new Error("A published featured score with a YouTube video ID is required.")
  }

  if (!biography || biography.data.status !== "published") {
    throw new Error("A published composer biography is required.")
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PortfolioHero
          videoId={featured.videoId}
          videoTitle={featured.shortTitle}
          videoDescription={featured.body}
        />
        <SelectedWork projects={projects} playlistUrl={playlistUrl} />
        <ServicesOverview />
        <ComposerAbout biography={biography.body} />
        <CreditsHighlight />
        <ProjectInquiry />
      </main>
      <SiteFooter />
    </div>
  )
}
