import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="#home" className="font-medium tracking-[0.08em] text-foreground">ARILADIA ENTERTAINMENT</Link>
        <p>Tymar Miles · Composer</p>
      </div>
    </footer>
  )
}
