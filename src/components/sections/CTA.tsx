"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Download, Star, Sparkles, MonitorSmartphone } from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { getRepoInfo, getLatestRelease } from "@/lib/github"
import { siteConfig } from "@/lib/constants"

function useCountUp(target: number, active: boolean, duration = 1200) {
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
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  useEffect(() => {
    let alive = true
    Promise.all([getRepoInfo(), getLatestRelease()])
      .then(([repo, release]) => {
        if (!alive) return
        if (repo) setStars(repo.stargazers_count)
        if (release)
          setDownloads(
            release.assets.reduce((sum, a) => sum + (a.download_count || 0), 0)
          )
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
    { icon: Sparkles, value: "24+", label: "Features built in" },
    { icon: MonitorSmartphone, value: "3", label: "Platforms supported" },
  ]

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 px-6 py-14 text-center text-white shadow-2xl shadow-violet-600/30 sm:px-12 lg:px-16 lg:py-20"
        >
          {/* Decorations */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="bg-grid mask-fade-y absolute inset-0 opacity-20 [filter:invert(1)]" />
            <div className="absolute -top-24 -left-24 size-72 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 size-72 rounded-full bg-cyan-300/25 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Ready to supercharge your clipboard?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Join the power users who stopped losing copies. Download FyClip
              today — free, open-source, and private by design.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 text-base font-bold text-violet-700 shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl sm:w-auto"
              >
                <Download className="size-5" />
                Download now
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl border border-white/40 bg-white/10 px-7 text-base font-semibold backdrop-blur transition hover:bg-white/20 sm:w-auto"
              >
                <GithubIcon className="size-5" />
                Star on GitHub
              </a>
            </div>
          </div>

          <dl className="relative mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl bg-white/10 px-4 py-5 backdrop-blur-sm"
              >
                <dt className="flex items-center justify-center gap-1.5 text-xs font-medium text-white/75">
                  <Icon className="size-3.5" />
                  {label}
                </dt>
                <dd className="mt-1.5 text-3xl font-extrabold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  )
}
