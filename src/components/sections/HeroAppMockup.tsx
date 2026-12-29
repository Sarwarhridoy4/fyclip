"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Pin,
  Star,
  Clock,
  Code2,
  Link2,
  FileText,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Pause,
  CornerDownLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"

type ClipType = "text" | "code" | "link" | "image"

interface Clip {
  id: number
  type: ClipType
  title: string
  preview?: string
  time: string
  pinned: boolean
  favorite: boolean
  tags: string[]
}

const initialClips: Clip[] = [
  {
    id: 1,
    type: "text",
    title: "Q3 launch notes — final draft for the team",
    time: "2 min ago",
    pinned: true,
    favorite: true,
    tags: ["work"],
  },
  {
    id: 2,
    type: "code",
    title: "debounced-search.ts",
    preview: "const q = useDebouncedValue(search, 200)",
    time: "14 min ago",
    pinned: true,
    favorite: false,
    tags: ["dev"],
  },
  {
    id: 3,
    type: "link",
    title: "github.com/Sarwarhridoy4/fyclip",
    time: "32 min ago",
    pinned: false,
    favorite: true,
    tags: ["repo"],
  },
  {
    id: 4,
    type: "image",
    title: "screenshot-2026-12-29.png",
    preview: "1920 × 1080 · PNG",
    time: "1 h ago",
    pinned: false,
    favorite: false,
    tags: ["design"],
  },
  {
    id: 5,
    type: "text",
    title: "Meeting moved to Thursday, 10:00 AM",
    time: "3 h ago",
    pinned: false,
    favorite: false,
    tags: ["work"],
  },
  {
    id: 6,
    type: "code",
    title: "docker-compose snippet",
    preview: "services:\n  app:\n    ports: [\"3000:3000\"]",
    time: "Yesterday",
    pinned: false,
    favorite: false,
    tags: ["dev", "ops"],
  },
]

const typeIcon: Record<ClipType, typeof FileText> = {
  text: FileText,
  code: Code2,
  link: Link2,
  image: ImageIcon,
}

const typeStyle: Record<ClipType, string> = {
  text: "bg-indigo-500/10 text-indigo-500",
  code: "bg-cyan-500/10 text-cyan-500",
  link: "bg-violet-500/10 text-violet-500",
  image: "bg-amber-500/10 text-amber-500",
}

/** Fully interactive product preview — search, filters, pin & favourite actually work. */
export function HeroAppMockup() {
  const [clips, setClips] = useState(initialClips)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "pinned" | "favourites" | ClipType>("all")
  const [activeId, setActiveId] = useState(1)

  const filters = useMemo(
    () =>
      [
        { id: "all" as const, label: "All clips", icon: Layers, count: clips.length },
        {
          id: "pinned" as const,
          label: "Pinned",
          icon: Pin,
          count: clips.filter((c) => c.pinned).length,
        },
        {
          id: "favourites" as const,
          label: "Favourites",
          icon: Star,
          count: clips.filter((c) => c.favorite).length,
        },
        {
          id: "code" as const,
          label: "Code",
          icon: Code2,
          count: clips.filter((c) => c.type === "code").length,
        },
        {
          id: "image" as const,
          label: "Images",
          icon: ImageIcon,
          count: clips.filter((c) => c.type === "image").length,
        },
        {
          id: "link" as const,
          label: "Links",
          icon: Link2,
          count: clips.filter((c) => c.type === "link").length,
        },
      ] as const,
    [clips]
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return clips.filter((clip) => {
      const matchesFilter =
        filter === "all"
          ? true
          : filter === "pinned"
            ? clip.pinned
            : filter === "favourites"
              ? clip.favorite
              : clip.type === filter
      if (!matchesFilter) return false
      if (!q) return true
      return (
        clip.title.toLowerCase().includes(q) ||
        clip.preview?.toLowerCase().includes(q) ||
        clip.tags.some((t) => t.includes(q))
      )
    })
  }, [clips, filter, query])

  const toggle = (id: number, key: "pinned" | "favorite") =>
    setClips((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [key]: !c[key] } : c))
    )

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card text-left shadow-2xl shadow-violet-600/10 ring-1 ring-foreground/5 sm:rounded-3xl">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-muted/50 px-4 py-3 sm:px-5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 truncate text-center text-xs font-medium text-muted-foreground sm:text-sm">
          FyClip — Clipboard History
        </p>
        <span className="hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 sm:inline-flex">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Monitoring
        </span>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar / filter chips */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-border p-3 no-scrollbar md:w-48 md:shrink-0 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-4">
          {filters.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-all md:w-full",
                filter === id
                  ? "bg-gradient-to-r from-indigo-600/15 to-cyan-500/10 text-primary ring-1 ring-primary/30"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                  filter === id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          ))}

          <div className="mt-auto hidden rounded-xl bg-primary/5 p-3 md:block">
            <p className="flex items-center gap-1.5 text-xs font-semibold">
              <ShieldCheck className="size-4 text-emerald-500" />
              Private by default
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              History stays on your device. Sensitive clips are detected automatically.
            </p>
          </div>
        </div>

        {/* Main panel */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          {/* Search */}
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your clipboard… try “dev”"
              aria-label="Search clips in this live preview"
              className="h-11 w-full rounded-xl border border-border bg-background pr-14 pl-10 text-sm shadow-inner outline-none placeholder:text-muted-foreground/70 focus:border-primary/50 focus:ring-2 focus:ring-primary/25"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
              {query ? `${visible.length} found` : "LIVE"}
            </kbd>
          </label>

          {/* Clip list */}
          <ul className="mt-3 space-y-2" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((clip) => {
                const Icon = typeIcon[clip.type]
                const isActive = activeId === clip.id
                return (
                  <motion.li
                    key={clip.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div
                      onClick={() => setActiveId(clip.id)}
                      className={cn(
                        "group flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all",
                        isActive
                          ? "border-primary/40 bg-primary/[0.04] ring-1 ring-primary/20"
                          : "border-border/70 bg-background hover:border-primary/30"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-lg",
                          typeStyle[clip.type]
                        )}
                      >
                        <Icon className="size-4.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{clip.title}</p>
                        {clip.preview && (
                          <p className="mt-0.5 truncate font-mono text-xs whitespace-pre-line text-muted-foreground">
                            {clip.preview}
                          </p>
                        )}
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Clock className="size-3" /> {clip.time}
                          </span>
                          {clip.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
                            >
                              #{t}
                            </span>
                          ))}
                          {isActive && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                              <CornerDownLeft className="size-3" /> Enter to paste
                            </span>
                          )}
                        </div>
                      </div>
                      <div
                        className={cn(
                          "flex shrink-0 gap-1 transition-opacity",
                          isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                        )}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => toggle(clip.id, "pinned")}
                          aria-label={clip.pinned ? "Unpin clip" : "Pin clip"}
                          aria-pressed={clip.pinned}
                          className={cn(
                            "flex size-8 items-center justify-center rounded-lg transition-colors",
                            clip.pinned
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Pin className={cn("size-4", clip.pinned && "fill-current")} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggle(clip.id, "favorite")}
                          aria-label={
                            clip.favorite ? "Remove from favourites" : "Add to favourites"
                          }
                          aria-pressed={clip.favorite}
                          className={cn(
                            "flex size-8 items-center justify-center rounded-lg transition-colors",
                            clip.favorite
                              ? "bg-amber-500/10 text-amber-500"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Star
                            className={cn("size-4", clip.favorite && "fill-current")}
                          />
                        </button>
                      </div>
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>

            {visible.length === 0 && (
              <li className="rounded-xl border border-dashed border-border p-8 text-center">
                <Search className="mx-auto size-6 text-muted-foreground" />
                <p className="mt-2 text-sm font-medium">No clips match “{query}”</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try searching for “dev”, “work” or clear the filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("")
                    setFilter("all")
                  }}
                  className="mt-3 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Reset preview
                </button>
              </li>
            )}
          </ul>

          {/* Footer hints */}
          <div className="mt-3 hidden items-center gap-4 border-t border-border pt-3 text-[11px] text-muted-foreground sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <Pause className="size-3.5" /> Pause anytime from the tray
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono">↑↓</kbd>
              navigate
              <kbd className="ml-2 rounded border border-border bg-muted px-1.5 py-0.5 font-mono">↵</kbd>
              paste
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
