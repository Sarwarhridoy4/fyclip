"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  History,
  Tags,
  Image as ImageIcon,
  FileText,
  Search,
  CaseSensitive,
  Calendar,
  Clock,
  Pin,
  PinOff,
  NotebookPen,
  Layers,
  Copy,
  SquareCheckBig,
  Undo2,
  FileDown,
  Lock,
  KeyRound,
  HardDrive,
  ShieldCheck,
  Command,
  Pause,
  PanelBottom,
  Settings,
  SearchX,
  FolderOpen,
  type LucideIcon,
} from "lucide-react"
import { Container } from "@/components/ui/container"
import { features } from "@/lib/constants"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  history: History,
  tags: Tags,
  image: ImageIcon,
  "file-text": FileText,
  search: Search,
  "case-sensitive": CaseSensitive,
  calendar: Calendar,
  clock: Clock,
  pin: Pin,
  "pin-off": PinOff,
  notebook: NotebookPen,
  layers: Layers,
  copy: Copy,
  "bulk-check": SquareCheckBig,
  undo: Undo2,
  export: FileDown,
  lock: Lock,
  key: KeyRound,
  "hard-drive": HardDrive,
  shield: ShieldCheck,
  command: Command,
  pause: Pause,
  tray: PanelBottom,
  settings: Settings,
}

const categoryBlurb: Record<string, string> = {
  Capture: "What FyClip records, automatically",
  Search: "Finding anything you've copied",
  Organize: "Pinning, snippets and limits",
  Actions: "Copy, bulk edit, undo, export",
  Security: "Encrypted at rest, verified updates",
  System: "Tray, Quick Panel, settings, themes",
}

const totalFeatures = features.reduce((n, c) => n + c.items.length, 0)

/* ---------- Highlight visuals (flat, modelled on the app's own UI) ---------- */

function SearchVisual() {
  return (
    <div className="mt-5" aria-hidden="true">
      <div className="flex items-center gap-2.5 rounded-md border border-border bg-app-field px-3 py-2">
        <span className="w-16 shrink-0 text-xs text-muted-foreground italic">
          6 results
        </span>
        <span className="flex-1 truncate text-sm text-foreground">
          Search clipboard history...(Ctrl+F)
        </span>
        <span className="rounded bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground">
          Aa
        </span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Case-insensitive (default)", "Case-sensitive", "Regex", "Fuzzy"].map(
          (mode, i) => (
            <span
              key={mode}
              className={cn(
                "rounded border px-2 py-1 text-[11px] font-medium",
                i === 0
                  ? "border-primary/60 bg-selected text-foreground"
                  : "border-border text-muted-foreground"
              )}
            >
              {mode}
            </span>
          )
        )}
      </div>
      <p className="mt-2.5 text-xs text-muted-foreground">
        Debounced as you type — invalid regexes show an inline error instead of
        a silent empty list.
      </p>
    </div>
  )
}

function OrganizeVisual() {
  return (
    <div className="mt-5 space-y-2" aria-hidden="true">
      <div className="rounded-md border border-border bg-background px-3 py-2.5">
        <p className="flex items-center gap-1.5 text-sm font-medium">
          <Pin className="size-3.5 fill-current" />
          <span className="truncate">Email signature snippet — sig</span>
        </p>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
          Best regards, {"{{clipboard}}"} {"{{date}}"}
        </p>
      </div>
      <div className="rounded-md border border-border bg-background px-3 py-2.5">
        <p className="truncate text-sm font-medium">Pinned clips stay on top</p>
        <p className="mt-0.5 text-xs text-muted-foreground italic">
          Text · pinned · Pinned Only toggle in the toolbar
        </p>
      </div>
    </div>
  )
}

function StorageVisual() {
  const files = [
    { name: "config.json", note: "theme, pause duration, history limit…" },
    { name: "clipboard_history.json", note: "encrypted (AES-256-GCM)" },
    { name: "encryption.key (+ .salt)", note: "PBKDF2 · 100,000 iterations" },
  ]
  return (
    <div className="mt-5 rounded-md border border-border bg-background p-3" aria-hidden="true">
      <p className="font-mono text-xs font-semibold">~/.fyclip/</p>
      <ul className="mt-2 space-y-1.5">
        {files.map((f) => (
          <li key={f.name} className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs">
            <span>{f.name}</span>
            <span className="text-muted-foreground">— {f.note}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 text-xs text-muted-foreground">
        On Windows the same files live in %USERPROFILE%\.fyclip.
      </p>
    </div>
  )
}

function QuickPanelVisual() {
  const keys = [
    ["Ctrl", "Shift", "V"],
    ["F1"],
  ]
  return (
    <div className="mt-5" aria-hidden="true">
      <div className="flex flex-wrap items-center gap-2">
        {keys.map((combo, i) => (
          <span key={i} className="inline-flex items-center gap-1">
            {combo.map((k) => (
              <kbd
                key={k}
                className="rounded border border-border bg-muted px-2 py-1 font-mono text-xs font-semibold shadow-[0_2px_0_var(--border)]"
              >
                {k}
              </kbd>
            ))}
          </span>
        ))}
        <span className="text-sm text-muted-foreground">or Quick Paste from the tray</span>
      </div>
      <p className="mt-2.5 text-xs text-muted-foreground">
        Opens the Quick Panel from any app. On pure-Wayland sessions the global
        hotkey may be unavailable — F1 and the tray still work.
      </p>
    </div>
  )
}

const highlights: {
  icon: LucideIcon
  title: string
  description: string
  visual: React.ComponentType
  wide?: boolean
}[] = [
  {
    icon: Search,
    title: "Search the way the app actually searches",
    description:
      "Debounced filtering with a live result count, four modes behind the Aa popover (case-insensitive by default), and date sort/filter — built for hundreds of clips, not dozens.",
    visual: SearchVisual,
    wide: true,
  },
  {
    icon: Pin,
    title: "Pin, categorise, snippet",
    description:
      "Pin what matters, auto-categorised rows (Links / Code / Contacts / Images / Files / Text), and a snippets editor with variables like {{date}}, {{time}} and {{clipboard}}.",
    visual: OrganizeVisual,
    wide: true,
  },
  {
    icon: Lock,
    title: "Encrypted local storage",
    description:
      "History is gzip-compressed then encrypted with AES-256-GCM under a ~/.fyclip folder. Keys are derived with PBKDF2 (100,000 iterations), and backups are password-protected with per-backup salting.",
    visual: StorageVisual,
  },
  {
    icon: Command,
    title: "Quick Panel, everywhere",
    description:
      "Jump back to any clip without leaving your current app: Ctrl+Shift+V globally, F1 while FyClip is focused, or Quick Paste from the system tray.",
    visual: QuickPanelVisual,
  },
]

export function Features() {
  const [activeCategory, setActiveCategory] = useState<string>("All")
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)

  // Press "/" anywhere (outside inputs) to jump to feature search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      if (e.key === "/" && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const categories = ["All", ...features.map((f) => f.category)]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return features
      .filter((c) => activeCategory === "All" || c.category === activeCategory)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (item) =>
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q)
        ),
      }))
      .filter((c) => c.items.length > 0)
  }, [activeCategory, query])

  const shownCount = filtered.reduce((n, c) => n + c.items.length, 0)
  const isFiltering = activeCategory !== "All" || query.trim() !== ""

  return (
    <section id="features" className="scroll-mt-20 py-20 lg:py-24">
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold tracking-wide text-link uppercase">
            Highlighted features
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Everything in the app, documented
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            No invented features — this section mirrors the FyClip app
            repository: capture, search, organisation, actions, security and
            system integration, exactly as the app implements them.
          </p>
        </motion.div>

        {/* Highlights */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {highlights.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
              className={cn(
                "card-glow group rounded-md border border-border bg-card p-6",
                card.wide && "md:col-span-2 lg:col-span-1"
              )}
            >
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-muted text-link">
                  <card.icon className="size-5.5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight">{card.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
              <card.visual />
            </motion.article>
          ))}
        </div>

        {/* Explore-all toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="mt-16"
        >
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Explore all {totalFeatures} features
              </h3>
              <p className="mt-1.5 text-muted-foreground">
                Filter by category or search — press{" "}
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold">
                  /
                </kbd>{" "}
                to jump to search.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              Showing <span className="font-bold text-foreground">{shownCount}</span> of{" "}
              {totalFeatures} features
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search features</span>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search features… e.g. snippets"
                className="h-10 w-full rounded-md border border-input bg-card pr-10 pl-9 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-ring focus:ring-1 focus:ring-ring"
              />
              <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                /
              </kbd>
            </label>

            <div
              role="tablist"
              aria-label="Feature categories"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0"
            >
              {categories.map((cat) => {
                const count =
                  cat === "All"
                    ? totalFeatures
                    : features.find((f) => f.category === cat)?.items.length ?? 0
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {cat}
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Feature grid */}
        {shownCount > 0 ? (
          <div className="mt-8 space-y-10">
            {filtered.map((category) => (
              <div key={category.category}>
                {activeCategory === "All" && !query.trim() && (
                  <div className="mb-4 flex items-center gap-3">
                    <h4 className="text-base font-bold tracking-tight">
                      {category.category}
                    </h4>
                    <span className="text-sm text-muted-foreground">
                      {categoryBlurb[category.category]}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                )}
                <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <AnimatePresence mode="popLayout">
                    {category.items.map((feature) => {
                      const Icon = iconMap[feature.icon] ?? FolderOpen
                      return (
                        <motion.article
                          key={`${category.category}-${feature.title}`}
                          layout
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.18 }}
                          className="card-glow group rounded-md border border-border bg-card p-5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="flex size-10 items-center justify-center rounded-md bg-muted text-link transition-colors group-hover:bg-selected">
                              <Icon className="size-5" />
                            </span>
                            <span className="rounded bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                              {category.category}
                            </span>
                          </div>
                          <h5 className="mt-4 font-bold tracking-tight">
                            {feature.title}
                          </h5>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </p>
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-md border border-dashed border-border bg-card/60 px-6 py-14 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <SearchX className="size-6" />
            </span>
            <h4 className="mt-4 text-lg font-bold">No features match “{query}”</h4>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
              Try a different keyword, or browse a category instead.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveCategory("All")
              }}
              className="mt-5 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Show all {totalFeatures} features
            </button>
          </div>
        )}

        {isFiltering && shownCount > 0 && (
          <p className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveCategory("All")
              }}
              className="text-sm font-semibold text-link underline-offset-4 hover:underline"
            >
              Clear filters
            </button>
          </p>
        )}

        {/* Documented defaults strip */}
        <p className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <History className="size-4 text-link" /> Default limit: 1,000 unpinned items
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="size-4 text-link" /> AES-256-GCM encrypted local storage
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Pause className="size-4 text-link" /> Pause capture defaults to 5 minutes
          </span>
        </p>
      </Container>
    </section>
  )
}
