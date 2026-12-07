"use client"

import type React from "react"
import { ArrowUpRight } from "lucide-react"

const contactEmail = "tymar.miles@ariladia.com"

export function ProjectInquiry() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const email = String(form.get("email") ?? "").trim()
    const projectType = String(form.get("projectType") ?? "").trim()
    const message = String(form.get("message") ?? "").trim()
    const subject = encodeURIComponent(`Project inquiry — ${projectType || "New project"}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`)

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section id="inquire" className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-primary">Project inquiry</p>
          <h2 className="max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-4xl">
            Let&apos;s talk about your project.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Share a few details and your email app will prepare a message to Ariladia Entertainment.
          </p>
          <a href={`mailto:${contactEmail}`} className="mt-7 inline-flex items-center gap-2 text-base text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">
            {contactEmail} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-describedby="inquiry-note">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-foreground">
              Name
              <input className="min-h-12 rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Your name" />
            </label>
            <label className="flex flex-col gap-2 text-sm text-foreground">
              Email
              <input className="min-h-12 rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-foreground">
            Project type
            <select className="min-h-12 rounded-lg border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors focus:border-primary" name="projectType" defaultValue="" required>
              <option value="" disabled>Select a project type</option>
              <option value="Film">Film</option>
              <option value="Television">Television</option>
              <option value="Game">Game</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-foreground">
            Message
            <textarea className="min-h-32 resize-y rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary" name="message" maxLength={4000} required placeholder="A little about the story, scope, and timeline…" />
          </label>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p id="inquiry-note" className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              This site doesn&apos;t send or store messages. Submitting opens your email app with a draft; you can also email the address directly.
            </p>
            <button type="submit" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              Prepare email <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
