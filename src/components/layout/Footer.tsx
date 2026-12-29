import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, CircleDot, Download, Bug, Sparkles } from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { siteConfig } from "@/lib/constants"

const columns = [
  {
    title: "Product",
    links: [
      { name: "Highlighted features", href: "#features" },
      { name: "How it works", href: "#how-it-works" },
      { name: "Screenshots", href: "#screenshots" },
      { name: "Download", href: "#download" },
      { name: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "GitHub repository", href: siteConfig.links.github, external: true },
      {
        name: "All releases",
        href: `${siteConfig.links.github}/releases`,
        external: true,
      },
      { name: "Report an issue", href: `${siteConfig.links.github}/issues`, external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { name: "Sarwar Hridoy", href: "https://github.com/Sarwarhridoy4", external: true },
      {
        name: "Contribute",
        href: `${siteConfig.links.github}/issues`,
        external: true,
      },
      {
        name: "Request a feature",
        href: `${siteConfig.links.github}/issues/new`,
        external: true,
      },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <Container>
        <div className="grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-16">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="FyClip — home">
              <Image
                src="/images/icon.png"
                alt=""
                width={36}
                height={36}
                className="size-9 rounded-md"
              />
              <span className="text-lg font-bold tracking-tight">
                FyClip
              </span>
            </Link>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A desktop clipboard manager for text, images, HTML, and files,
              built with Go and Fyne — for people who copy a lot and want fast
              recall, reliable history, and safer local storage.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-primary/50 opacity-60" />
                  <span className="relative size-2 rounded-full bg-primary" />
                </span>
                Free &amp; open-source
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                <CircleDot className="size-3.5 text-primary" />
                MIT licensed
              </span>
            </div>
            <div className="mt-6 flex gap-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FyClip on GitHub"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-foreground"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={`${siteConfig.links.github}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FyClip releases"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-foreground"
              >
                <Download className="size-5" />
              </a>
              <a
                href={`${siteConfig.links.github}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Report an issue"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-foreground"
              >
                <Bug className="size-5" />
              </a>
              <a
                href="#features"
                aria-label="Highlighted features"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-foreground"
              >
                <Sparkles className="size-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold tracking-wide uppercase">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-link"
                      >
                        {link.name}
                        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-link"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} FyClip. Released under the MIT License.
          </p>
          <p>
            Made with care by{" "}
            <a
              href="https://github.com/Sarwarhridoy4"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline-offset-4 hover:text-link hover:underline"
            >
              Sarwar Hridoy
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
