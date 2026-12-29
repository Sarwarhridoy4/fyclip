"use client"

import { useEffect, useMemo, useState, useSyncExternalStore } from "react"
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
  Windows: "Installer from GitHub releases",
  macOS: "Package from GitHub releases",
  Linux: ".deb · AppImage · tarball",
}

const platformOrder = ["Windows", "macOS", "Linux"]

const DEB_COMMAND = "sudo dpkg -i fyclip_<version>_<arch>.deb"
const APPIMAGE_COMMAND = "chmod +x fyclip_<version>_<arch>.AppImage"
const CLONE_COMMAND = `git clone ${siteConfig.links.github}.git`
const BUILD_COMMAND = "go mod download && make build"

const emptySubscribe = () => () => {}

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

function CommandRow({
  command,
  copied,
  onCopy,
  label,
}: {
  command: string
  copied: boolean
  onCopy: () => void
  label: string
}) {
  return (
    <div className="flex items-center gap-2">
      <code className="inline-flex h-10 min-w-0 flex-1 items-center overflow-x-auto rounded-md bg-muted px-3 font-mono text-[13px] whitespace-nowrap">
        {command}
      </code>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`Copy command: ${label}`}
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md border transition-colors",
          copied
            ? "border-primary bg-selected text-link"
            : "border-border bg-background hover:bg-muted"
        )}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
    </div>
  )
}

export function Download() {
  const [releases, setReleases] = useState<GitHubRelease[]>([])
  const [selectedTag, setSelectedTag] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const recommended = useSyncExternalStore(
    emptySubscribe,
    detectPlatform,
    () => null
  )
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [notesOpen, setNotesOpen] = useState(false)

  useEffect(() => {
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
    // Fallback to the documented catalogue so the section always works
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

  const copyCommand = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="download" className="scroll-mt-20 py-20 lg:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold tracking-wide text-link uppercase">
            Download
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            FyClip for your platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Packages are published on GitHub releases.
            {recommendedPlatform ? (
              <>
                {" "}
                We detected{" "}
                <strong className="text-foreground">{recommendedPlatform}</strong> —
                that card is highlighted for you.
              </>
            ) : (
              " Pick your system below."
            )}
          </p>

          {!loading && isLive && releases.length > 0 && (
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="release-select"
                className="text-sm font-medium text-muted-foreground"
              >
                Version
              </label>
              <div className="relative w-full sm:w-auto">
                <select
                  id="release-select"
                  value={selectedRelease.tag_name}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="h-10 w-full cursor-pointer appearance-none rounded-md border border-input bg-card pr-9 pl-3 text-sm font-semibold outline-none focus:border-ring focus:ring-1 focus:ring-ring sm:w-auto"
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
          <div
            className="mt-10 grid gap-4 md:grid-cols-3"
            role="status"
            aria-label="Loading downloads"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-60 animate-pulse rounded-md border border-border bg-muted/60"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {platforms.map((platform, i) => {
              const Icon = platformIcon[platform.platform] ?? Monitor
              const isRecommended = platform.platform === recommendedPlatform
              const primary = platform.versions[0]
              return (
                <motion.article
                  key={platform.platform}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={cn(
                    "relative flex flex-col rounded-md border bg-card p-6",
                    isRecommended
                      ? "border-primary ring-1 ring-primary"
                      : "card-glow border-border"
                  )}
                >
                  {isRecommended && (
                    <span className="absolute -top-3 left-5 rounded bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground">
                      Recommended for you
                    </span>
                  )}

                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-md",
                        isRecommended
                          ? "bg-selected text-link"
                          : "bg-muted text-foreground"
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-bold tracking-tight">{platform.platform}</h3>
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
                        "mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors",
                        isRecommended
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "border border-border bg-background hover:bg-muted"
                      )}
                    >
                      <DownloadIcon className="size-4" />
                      Download for {platform.platform}
                    </a>
                  )}

                  <ul className="mt-3 flex-1 space-y-0.5">
                    {platform.versions.map((version) => (
                      <li key={version.file}>
                        <a
                          href={version.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2.5 rounded px-2 py-2 text-sm transition-colors hover:bg-muted"
                        >
                          <FileDown className="size-4 shrink-0 text-muted-foreground group-hover:text-link" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium">
                              {version.name}
                            </span>
                            <span className="block truncate font-mono text-[11px] text-muted-foreground">
                              {version.file}
                              {version.size ? ` · ${version.size}` : ""}
                            </span>
                          </span>
                          {typeof version.downloadCount === "number" && (
                            <span className="shrink-0 text-[11px] whitespace-nowrap text-muted-foreground tabular-nums">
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

        {/* Linux install + source row */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-md border border-border bg-card p-6"
          >
            <h3 className="font-bold tracking-tight">Install on Linux</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Debian package, or run the AppImage. Linux dependencies:{" "}
              <code className="font-mono text-xs">xclip</code> (X11) or{" "}
              <code className="font-mono text-xs">wl-clipboard</code> (Wayland).
            </p>
            <div className="mt-4 space-y-2">
              <CommandRow
                command={DEB_COMMAND}
                label="Debian package install"
                copied={copiedKey === "deb"}
                onCopy={() => void copyCommand("deb", DEB_COMMAND)}
              />
              <CommandRow
                command={APPIMAGE_COMMAND}
                label="AppImage permission"
                copied={copiedKey === "appimage"}
                onCopy={() => void copyCommand("appimage", APPIMAGE_COMMAND)}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-md border border-border bg-card p-6"
          >
            <h3 className="font-bold tracking-tight">Build from source</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Requires Go 1.26.1 and Fyne v2.8.5 (see the app repository).
            </p>
            <div className="mt-4 space-y-2">
              <CommandRow
                command={CLONE_COMMAND}
                label="Clone the repository"
                copied={copiedKey === "clone"}
                onCopy={() => void copyCommand("clone", CLONE_COMMAND)}
              />
              <CommandRow
                command={BUILD_COMMAND}
                label="Download modules and build"
                copied={copiedKey === "build"}
                onCopy={() => void copyCommand("build", BUILD_COMMAND)}
              />
            </div>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-link underline-offset-4 hover:underline"
            >
              <GithubIcon className="size-4" />
              Build instructions on GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>
        </div>

        {/* Release notes */}
        {isLive && selectedRelease.body && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-4 rounded-md border border-border bg-card"
          >
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              aria-expanded={notesOpen}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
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
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-border px-6 py-5">
                    <div className="max-h-80 max-w-none overflow-y-auto text-sm leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-link [&_a]:underline-offset-4 hover:[&_a]:underline [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_h1]:mt-2 [&_h1]:mb-2 [&_h1]:text-base [&_h1]:font-bold [&_h1]:text-foreground [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-foreground [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
                      <ReactMarkdown>{selectedRelease.body}</ReactMarkdown>
                    </div>
                    <a
                      href={selectedRelease.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-link underline-offset-4 hover:underline"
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
