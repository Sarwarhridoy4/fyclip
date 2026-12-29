"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  History,
  Search,
  Pin,
  Star,
  Image as ImageIcon,
  Code2,
  File,
  FileText,
  FolderOpen,
  Tag,
  Layers,
  Lock,
  HardDrive,
  ShieldCheck,
  EyeOff,
  Power,
  Pause,
  PanelBottom,
  RefreshCw,
  Zap,
  Loader2,
  Hash,
  Cpu,
  Sparkles,
  SearchX,
  Clock,
  ShieldCheck as ShieldCheckIcon,
  FileCode2,
  type LucideIcon,
} from "lucide-react"
import { Container } from "@/components/ui/container"
import { features } from "@/lib/constants"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  history: History,
  search: Search,
  pin: Pin,
  star: Star,
  image: ImageIcon,
  code: Code2,
  file: File,
  markdown: FileText,
  folder: FolderOpen,
  tag: Tag,
  "file-text": FileText,
  layers: Layers,
  lock: Lock,
  "hard-drive": HardDrive,
  shield: ShieldCheck,
  "eye-off": EyeOff,
  power: Power,
  pause: Pause,
  "minimize-2": PanelBottom,
  "refresh-cw": RefreshCw,
  zap: Zap,
  loader: Loader2,
  hash: Hash,
  cpu: Cpu,
}

const categoryStyles: Record<string, { gradient: string; chip: string; blurb: string }> = {
  Core: {
    gradient: "from-indigo-500 to-violet-600",
    chip: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    blurb: "The everyday essentials",
  },
  Content: {
    gradient: "from-cyan-500 to-sky-600",
    chip: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    blurb: "Every kind of copy, handled",
  },
  Organization: {
    gradient: "from-amber-500 to-orange-600",
    chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    blurb: "Keep everything tidy",
  },
  Security: {
    gradient: "from-emerald-500 to-teal-600",
    chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    blurb: "Private, local, protected",
  },
  System: {
    gradient: "from-fuchsia-500 to-pink-600",
    chip: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400",
    blurb: "Fits right into your workflow",
  },
  Performance: {
    gradient: "from-blue-500 to-indigo-600",
    chip: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    blurb: "Fast, light, invisible",
  },
}

const totalFeatures = features.reduce((n, c) => n + c.items.length, 0)

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 text-xs font-bold tracking-wide text-primary uppercase">
      <Sparkles className="size-3.5" />
      {children}
    </span>
  )
}

/** Mini visual: a growing timeline of clips */
function HistoryVisual() {
  const rows = [
    { label: "“final-report.pdf” copied", time: "now" },
    { label: "Screenshot_42.png", time: "1m" },
    { label: "const api = await fetch(…)", time: "4m" },
    { label: "https://…/design-system", time: "9m" },
  ]
  return (
    <div className="relative mt-6 space-y-2" aria-hidden="true">
      <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-indigo-400/60 via-violet-400/40 to-transparent" />
      {rows.map((r, i) => (
        <motion.div
          key={r.label}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.35 }}
          className="relative flex items-center gap-3 pl-0.5"
        >
          <span
            className={cn(
              "z-10 size-3.5 rounded-full border-2 border-background",
              i === 0 ? "bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.2)]" : "bg-muted-foreground/40"
            )}
          />
          <span className="flex-1 truncate rounded-lg border border-border/70 bg-background/70 px-3 py-2 font-mono text-xs text-muted-foreground">
            {r.label}
          </span>
          <span className="text-[11px] font-medium text-muted-foreground/70">{r.time}</span>
        </motion.div>
      ))}
    </div>
  )
}

/** Mini visual: search with highlighted match */
function SearchVisual() {
  return (
    <div className="mt-6 space-y-2" aria-hidden="true">
      <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-muted-foreground shadow-inner">
        <Search className="size-4" />
        design
        <span className="ml-auto rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
          ⌘K
        </span>
      </div>
      <div className="rounded-xl border border-primary/30 bg-primary/[0.04] px-3.5 py-2.5 text-sm ring-1 ring-primary/15">
        <span className="font-medium">color token — </span>
        <mark className="rounded bg-amber-400/40 px-0.5 font-semibold text-inherit dark:bg-amber-400/30">
          design
        </mark>
        <span className="text-muted-foreground"> / primary-600</span>
      </div>
      <p className="px-1 text-xs text-muted-foreground">1,284 clips searched — best match first</p>
    </div>
  )
}

/** Mini visual: protected sensitive clip */
function PrivacyVisual() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-xl border border-border bg-background p-3.5" aria-hidden="true">
      <p className="font-mono text-xs text-muted-foreground blur-[5px] select-none">
        api_key: sk-••••••••••••••••4f2a
      </p>
      <p className="mt-1.5 font-mono text-xs text-muted-foreground blur-[5px] select-none">
        password: ••••••••••••
      </p>
      <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
        <ShieldCheckIcon className="size-4 text-emerald-500" />
        <p className="text-xs font-medium">Detected &amp; hidden automatically</p>
        <EyeOff className="ml-auto size-4 text-muted-foreground" />
      </div>
    </div>
  )
}

/** Mini visual: content-type chips */
function ContentVisual() {
  const chips: { icon: LucideIcon; label: string; cls: string }[] = [
    { icon: FileText, label: "Text", cls: "bg-indigo-500/10 text-indigo-500" },
    { icon: Code2, label: "Code", cls: "bg-cyan-500/10 text-cyan-500" },
    { icon: ImageIcon, label: "Images", cls: "bg-amber-500/10 text-amber-500" },
    { icon: File, label: "Files", cls: "bg-emerald-500/10 text-emerald-500" },
    { icon: FileCode2, label: "HTML", cls: "bg-orange-500/10 text-orange-500" },
    { icon: Hash, label: "Markdown", cls: "bg-violet-500/10 text-violet-500" },
  ]
  return (
    <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
      {chips.map(({ icon: Icon, label, cls }) => (
        <span
          key={label}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
            cls
          )}
        >
          <Icon className="size-3.5" />
          {label}
        </span>
      ))}
    </div>
  )
}

const bento: {
  icon: LucideIcon
  gradient: string
  title: string
  description: string
  visual: React.ComponentType
  wide?: boolean
}[] = [
  {
    icon: History,
    gradient: "from-indigo-500 to-violet-600",
    title: "Unlimited history — you never lose a copy",
    description:
      "Everything you copy is saved in a beautiful, searchable timeline. Close the app, reboot, come back weeks later — it's all still there.",
    visual: HistoryVisual,
    wide: true,
  },
  {
    icon: Search,
    gradient: "from-cyan-500 to-sky-600",
    title: "Smart search that finds it instantly",
    description:
      "Type a few letters and jump straight to that snippet, link or screenshot — matched across text, code, tags and previews.",
    visual: SearchVisual,
    wide: true,
  },
  {
    icon: ShieldCheck,
    gradient: "from-emerald-500 to-teal-600",
    title: "Private by default",
    description:
      "Your history lives on your device — never on a server. Passwords and keys are detected and hidden automatically.",
    visual: PrivacyVisual,
  },
  {
    icon: Layers,
    gradient: "from-fuchsia-500 to-pink-600",
    title: "Made for every kind of content",
    description:
      "Plain text, rich HTML, code, images, files and Markdown — FyClip preserves exactly what you copied, formatting included.",
    visual: ContentVisual,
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
    <section id="features" className="relative scroll-mt-20 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-violet-500/[0.04] to-transparent"
        aria-hidden="true"
      />
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-3xl text-center"
        >
          <Eyebrow>Highlighted features</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            One manager for <span className="text-gradient">everything you copy</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Stop re-copying the same snippet ten times a day. FyClip keeps your
            whole clipboard organised, searchable and ready to paste — in
            seconds, not minutes.
          </p>
        </motion.div>

        {/* Bento highlights */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {bento.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
              className={cn(
                "card-glow group overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7",
                card.wide && "md:col-span-2 lg:col-span-1 xl:col-span-1"
              )}
            >
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3",
                    card.gradient
                  )}
                >
                  <card.icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{card.title}</h3>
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-20"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Explore all {totalFeatures} features
              </h3>
              <p className="mt-1.5 text-muted-foreground">
                Filter by category or search — go on, press{" "}
                <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold">
                  /
                </kbd>{" "}
                to jump to search.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              Showing{" "}
              <span className="font-bold text-foreground">{shownCount}</span> of{" "}
              {totalFeatures} features
            </p>
          </div>

          {/* Search + category tabs */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search features</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search features… e.g. encryption"
                className="h-11 w-full rounded-xl border border-border bg-card pr-10 pl-10 text-sm shadow-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary/50 focus:ring-2 focus:ring-primary/25"
              />
              <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                /
              </kbd>
            </label>

            <div
              role="tablist"
              aria-label="Feature categories"
              className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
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
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-all",
                      isActive
                        ? "border-transparent bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-violet-600/25"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {cat}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                        isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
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
            {filtered.map((category) => {
              const style = categoryStyles[category.category]
              return (
                <div key={category.category}>
                  {activeCategory === "All" && !query.trim() && (
                    <div className="mb-4 flex items-center gap-3">
                      <h4 className="text-base font-bold tracking-tight">
                        {category.category}
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {style?.blurb}
                      </span>
                      <span className="h-px flex-1 bg-border" aria-hidden="true" />
                    </div>
                  )}
                  <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <AnimatePresence mode="popLayout">
                      {category.items.map((feature) => {
                        const Icon = iconMap[feature.icon] ?? Sparkles
                        return (
                          <motion.article
                            key={`${category.category}-${feature.title}`}
                            layout
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.94 }}
                            transition={{ duration: 0.2 }}
                            className="card-glow group rounded-2xl border border-border bg-card p-5 shadow-sm"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span
                                className={cn(
                                  "flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110",
                                  style?.gradient ?? "from-indigo-500 to-violet-600"
                                )}
                              >
                                <Icon className="size-5.5" />
                              </span>
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                                  style?.chip
                                )}
                              >
                                {category.category}
                              </span>
                            </div>
                            <h5 className="mt-4 font-bold tracking-tight">{feature.title}</h5>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                              {feature.description}
                            </p>
                          </motion.article>
                        )
                      })}
                    </AnimatePresence>
                  </motion.div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <SearchX className="size-7" />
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
              className="mt-5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:brightness-110"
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
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Clear filters
            </button>
          </p>
        )}

        {/* Small print strip */}
        <p className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4 text-primary" /> Set up in under a minute
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-emerald-500" /> No telemetry, no account
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="size-4 text-amber-500" /> Lightweight — &lt;50&nbsp;MB RAM
          </span>
        </p>
      </Container>
    </section>
  )
}
