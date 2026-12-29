"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Download as DownloadIcon,
  ChevronDown,
  Monitor,
  Apple,
  Terminal,
  Check,
  Copy,
  FileDown,
  ArrowUpRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import {
  getAllReleases,
  formatFileSize,
  getPlatformFromAsset,
} from "@/lib/github"
import { downloads as fallbackDownloads, siteConfig } from "@/lib/constants"
import type { GitHubRelease } from "@/types"
import { cn } from "@/lib/utils"
import ReactMarkdown from "react-markdown"

interface PlatformDownload {
  platform: string
  versions: {
    name: string
    file: string
    size: string
    downloadUrl: string
    downloadCount?: number
  }[]
}

const platformIcon: Record<string, LucideIcon> = {
  Windows: Monitor,
  macOS: Apple,
  Linux: Terminal,
}

const platformHint: Record<string, string> = {
  Windows: "Installer for Windows 10 & 11",
  macOS: ".dmg for Intel and Apple Silicon",
  Linux: ".deb, .rpm, AppImage & Snap",
}

const platformOrder = ["Windows", "macOS", "Linux"]

function detectPlatform(): string | null {
  if (typeof navigator === "undefined") return null
  const ua = navigator.userAgent.toLowerCase()
  const platform = (navigator.platform ?? "").toLowerCase()
  if (ua.includes("win") || platform.includes("win")) return "Windows"
  if (ua.includes("mac") || platform.includes("mac")) return "macOS"
  if (ua.includes("linux") || platform.includes("linux")) return "Linux"
  return null
}

function prettyName(file: string) {
  return file
    .replace(/\.(exe|dmg|deb|rpm|AppImage|zip|tar\.gz|msi)$/i, "")
    .replace(/[-_]+/g, " ")
    .trim()
}

export function Download() {
  const [releases, setReleases] = useState<GitHubRelease[]>([])
  const [selectedTag, setSelectedTag] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [recommended, setRecommended] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)

  useEffect(() => {
    setRecommended(detectPlatform())
    let alive = true
    getAllReleases()
      .then((all) => {
        if (!alive) return
        setReleases(all)
        if (all.length > 0) setSelectedTag(all[0].tag_name)
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const selectedRelease = useMemo(
    () => releases.find((r) => r.tag_name === selectedTag) ?? releases[0],
    [releases, selectedTag]
  )

  const platforms: PlatformDownload[] = useMemo(() => {
    if (selectedRelease) {
      const map = new Map<string, PlatformDownload>()
      for (const asset of selectedRelease.assets) {
        const platform = getPlatformFromAsset(asset.name)
        if (platform === "Other") continue
        if (!map.has(platform)) map.set(platform, { platform, versions: [] })
        map.get(platform)!.versions.push({
          name: prettyName(asset.name),
          file: asset.name,
          size: formatFileSize(asset.size),
          downloadUrl: asset.browser_download_url,
          downloadCount: asset.download_count,
        })
      }
      return [...map.values()].sort(
        (a, b) => platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform)
      )
    }
    // Fallback to curated catalogue so the section always works
    return fallbackDownloads.map((p) => ({
      platform: p.platform,
      versions: p.versions.map((v) => ({
        name: v.name,
        file: v.file,
        size: v.size,
        downloadUrl: `${siteConfig.links.github}/releases`,
      })),
    }))
  }, [selectedRelease])

  const isLive = Boolean(selectedRelease)
  const recommendedPlatform =
    recommended && platforms.some((p) => p.platform === recommended)
      ? recommended
      : null

  const copyInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText("snap install fyclip")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="download" className="relative scroll-mt-20 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-indigo-500/[0.05] to-transparent"
        aria-hidden="true"
      />
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Download
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Get FyClip for <span className="text-gradient">your platform</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Free, open-source and ready in under a minute.
            {recommendedPlatform ? (
              <>
                {" "}
                We detected <strong className="text-foreground">{recommendedPlatform}</strong>{" "}
                — that installer is highlighted for you below.
              </>
            ) : (
              " Pick your system below to get started."
            )}
          </p>

          {/* Version selector */}
          {!loading && isLive && releases.length > 0 && (
            <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <label htmlFor="release-select" className="text-sm font-medium text-muted-foreground">
                Version
              </label>
              <div className="relative">
                <select
                  id="release-select"
                  value={selectedRelease.tag_name}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="h-11 cursor-pointer appearance-none rounded-xl border border-border bg-card pr-10 pl-4 text-sm font-semibold shadow-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/25"
                >
                  {releases.map((r, i) => (
                    <option key={r.tag_name} value={r.tag_name}>
                      {r.tag_name}
                      {i === 0 ? " (latest)" : ""} —{" "}
                      {new Date(r.published_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          )}
        </motion.div>

        {/* Platform cards */}
        {loading ? (
          <div className="mt-12 grid gap-5 md:grid-cols-3" role="status" aria-label="Loading downloads">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-3xl border border-border bg-muted/60"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {platforms.map((platform, i) => {
              const Icon = platformIcon[platform.platform] ?? Monitor
              const isRecommended = platform.platform === recommendedPlatform
              const primary = platform.versions[0]
              return (
                <motion.article
                  key={platform.platform}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className={cn(
                    "relative flex flex-col rounded-3xl border bg-card p-6 shadow-sm transition-all",
                    isRecommended
                      ? "border-primary/50 shadow-xl shadow-violet-600/10 ring-2 ring-primary/25"
                      : "border-border hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                  )}
                >
                  {isRecommended && (
                    <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-3 py-1 text-[11px] font-bold text-white shadow-lg">
                      <Sparkles className="size-3" />
                      Recommended for you
                    </span>
                  )}

                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "flex size-13 items-center justify-center rounded-2xl text-white shadow-md",
                        isRecommended
                          ? "bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500"
                          : "bg-gradient-to-br from-slate-500 to-slate-600 dark:from-slate-600 dark:to-slate-700"
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{platform.platform}</h3>
                      <p className="text-xs text-muted-foreground">
                        {platformHint[platform.platform]}
                      </p>
                    </div>
                  </div>

                  {primary && (
                    <a
                      href={primary.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition",
                        isRecommended
                          ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30 hover:brightness-110"
                          : "border border-border bg-background hover:bg-muted"
                      )}
                    >
                      <DownloadIcon className="size-4.5" />
                      Download for {platform.platform}
                    </a>
                  )}

                  <ul className="mt-4 flex-1 space-y-1.5">
                    {platform.versions.map((version) => (
                      <li key={version.file}>
                        <a
                          href={version.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-muted"
                        >
                          <FileDown className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium">{version.name}</span>
                            <span className="block truncate font-mono text-[11px] text-muted-foreground">
                              {version.file} · {version.size}
                            </span>
                          </span>
                          {typeof version.downloadCount === "number" && (
                            <span className="text-[11px] text-muted-foreground tabular-nums">
                              {version.downloadCount.toLocaleString()} downloads
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              )
            })}
          </div>
        )}

        {/* Snap + source row */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-bold tracking-tight">Prefer the Snap Store?</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                One command installs FyClip on any Snap-ready Linux distro.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <code className="inline-flex h-11 items-center rounded-xl bg-muted px-3.5 font-mono text-sm font-medium">
                snap install fyclip
              </code>
              <button
                type="button"
                onClick={copyInstallCommand}
                aria-label="Copy Snap install command"
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl border transition-all",
                  copied
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                    : "border-border bg-background hover:bg-muted"
                )}
              >
                {copied ? <Check className="size-4.5" /> : <Copy className="size-4.5" />}
              </button>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-semibold text-emerald-500"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-bold tracking-tight">Build from source</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Developers can compile the latest code and contribute on GitHub.
              </p>
            </div>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold transition hover:bg-muted"
            >
              <GithubIcon className="size-4" />
              View source
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>
        </div>

        {/* Release notes */}
        {isLive && selectedRelease.body && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-6 rounded-3xl border border-border bg-card shadow-sm"
          >
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              aria-expanded={notesOpen}
              className="flex w-full items-center justify-between px-6 py-5 text-left"
            >
              <span>
                <span className="block font-bold tracking-tight">
                  Release notes — {selectedRelease.tag_name}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  Released{" "}
                  {new Date(selectedRelease.published_at).toLocaleDateString(undefined, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-muted-foreground transition-transform",
                  notesOpen && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {notesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-border px-6 py-5">
                    <div className="max-h-80 max-w-none overflow-y-auto text-sm leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_h1]:mt-2 [&_h1]:mb-2 [&_h1]:text-base [&_h1]:font-bold [&_h1]:text-foreground [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-foreground [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
                      <ReactMarkdown>{selectedRelease.body}</ReactMarkdown>
                    </div>
                    <a
                      href={selectedRelease.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      View this release on GitHub
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>
    </section>
  )
}
