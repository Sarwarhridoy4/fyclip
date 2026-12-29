"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Download, Star, Tag, History } from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { getRepoInfo, getLatestRelease } from "@/lib/github"
import { siteConfig } from "@/lib/constants"

function useCountUp(target: number, active: boolean, duration = 1000) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active || target <= 0) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`
  return num.toString()
}

export function CTA() {
  const [stars, setStars] = useState<number | null>(null)
  const [downloads, setDownloads] = useState<number | null>(null)
  const [version, setVersion] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  useEffect(() => {
    let alive = true
    Promise.all([getRepoInfo(), getLatestRelease()])
      .then(([repo, release]) => {
        if (!alive) return
        if (repo) setStars(repo.stargazers_count)
        if (release) {
          setDownloads(
            release.assets.reduce((sum, a) => sum + (a.download_count || 0), 0)
          )
          setVersion(release.tag_name)
        }
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  const animatedStars = useCountUp(stars ?? 0, inView)
  const animatedDownloads = useCountUp(downloads ?? 0, inView)

  const stats = [
    {
      icon: Star,
      value: stars === null ? "—" : formatNumber(animatedStars),
      label: "GitHub stars",
    },
    {
      icon: Download,
      value: downloads === null ? "—" : formatNumber(animatedDownloads),
      label: "Latest-release downloads",
    },
    {
      icon: Tag,
      value: version ?? "—",
      label: "Latest release",
    },
    {
      icon: History,
      value: "1,000",
      label: "Default unpinned history limit",
    },
  ]

  return (
    <section className="py-20 lg:py-24">
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="rounded-md border border-border bg-[#171718] px-6 py-12 text-center text-white sm:px-12 lg:px-16 lg:py-16 dark:bg-card"
        >
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              FyClip — Clipboard Manager
            </h2>
            <p className="mt-3 leading-relaxed text-white/70 dark:text-muted-foreground">
              A desktop clipboard manager for text, images, HTML, and files,
              built with Go and Fyne. Free and MIT-licensed on GitHub.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
              >
                <Download className="size-5" />
                Go to downloads
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-white/25 bg-transparent px-6 text-base font-semibold text-white transition-colors hover:bg-white/10 dark:border-border dark:text-foreground dark:hover:bg-muted sm:w-auto"
              >
                <GithubIcon className="size-5" />
                Star on GitHub
              </a>
            </div>
          </div>

          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-md border border-white/15 bg-white/5 px-4 py-4 dark:border-border dark:bg-muted/50"
              >
                <dt className="flex items-center justify-center gap-1.5 text-xs font-medium text-white/60 dark:text-muted-foreground">
                  <Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </dt>
                <dd className="mt-1.5 text-2xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  )
}
