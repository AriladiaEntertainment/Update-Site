import Link from "next/link"

const navigation = [
  { label: "Selected Work", href: "#selected-work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Credits", href: "#credits" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="#home" className="shrink-0 text-sm font-semibold tracking-[0.08em] text-foreground sm:text-base">
          ARILADIA <span className="font-normal text-muted-foreground">ENTERTAINMENT</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#inquire"
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-sm"
        >
          Inquire
        </Link>
      </div>
      <nav aria-label="Mobile navigation" className="border-t border-border/50 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-x-auto px-5 py-2.5 text-xs sm:px-8">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
