"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Pin,
  Trash2,
  Pause,
  Play,
  Square,
  MoreHorizontal,
  Copy,
  X,
  Check,
  Minus,
  Image as ImageIcon,
  FileText,
  FileCode2,
  Link2,
  Files,
  Circle,
  Undo2,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Category = "Text" | "Code" | "Link" | "Image" | "File"

interface Clip {
  id: number
  category: Category
  title: string
  preview: string
  copiedAt: string
  ago: string
  size: string
  sizeBytes: number
  copies: number
  pinned: boolean
}

const initialClips: Clip[] = [
  {
    id: 1,
    category: "Text",
    title: "Meeting moved to Thursday, 10:00 AM — bring the Q3 numbers",
    preview: "Meeting moved to Thursday, 10:00 AM.\nBring the Q3 numbers and the release checklist.",
    copiedAt: "2026-12-29 09:41:07",
    ago: "just now",
    size: "87 B",
    sizeBytes: 87,
    copies: 1,
    pinned: true,
  },
  {
    id: 2,
    category: "Code",
    title: "debounced-search snippet",
    preview: "const q = useDebouncedValue(search, 200)\nuseEffect(() => onSearch(q), [q])",
    copiedAt: "2026-12-29 09:38:52",
    ago: "3m ago",
    size: "2.8 KB",
    sizeBytes: 2800,
    copies: 2,
    pinned: false,
  },
  {
    id: 3,
    category: "Link",
    title: "github.com/Sarwarhridoy4/FyClip__Advanced-Clipboard-Manager",
    preview: "https://github.com/Sarwarhridoy4/FyClip__Advanced-Clipboard-Manager",
    copiedAt: "2026-12-29 09:12:20",
    ago: "29m ago",
    size: "58 B",
    sizeBytes: 58,
    copies: 1,
    pinned: false,
  },
  {
    id: 4,
    category: "Image",
    title: "screenshot-2026-12-29.png",
    preview: "1920 × 1080 · PNG · 150×150 thumbnail generated in background",
    copiedAt: "2026-12-29 08:57:41",
    ago: "44m ago",
    size: "412 KB",
    sizeBytes: 412000,
    copies: 1,
    pinned: true,
  },
  {
    id: 5,
    category: "Text",
    title: "Email signature",
    preview: "Best regards,\nSarwar",
    copiedAt: "2026-12-28 17:23:05",
    ago: "Yesterday",
    size: "20 B",
    sizeBytes: 20,
    copies: 1,
    pinned: false,
  },
  {
    id: 6,
    category: "File",
    title: "release-checklist.pdf",
    preview: "release-checklist.pdf · PDF document",
    copiedAt: "2026-12-28 11:02:18",
    ago: "Yesterday",
    size: "1.2 MB",
    sizeBytes: 1200000,
    copies: 1,
    pinned: false,
  },
]

const categoryIcon: Record<Category, typeof FileText> = {
  Text: FileText,
  Code: FileCode2,
  Link: Link2,
  Image: ImageIcon,
  File: Files,
}

function formatStorage(bytes: number) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(1)} KB`
  return `${bytes} B`
}

function ToolbarButton({
  icon: Icon,
  label,
  onClick,
  active,
  disabled,
}: {
  icon: typeof Copy
  label: string
  onClick?: () => void
  active?: boolean
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={cn(
        "inline-flex h-9 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-[13px] font-medium whitespace-nowrap transition-colors disabled:opacity-40",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-app-btn text-foreground hover:bg-muted"
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sr-only sm:hidden">{label}</span>
    </button>
  )
}

/**
 * Recreation of the FyClip desktop window, following the app's own UI
 * (Fyne default theme: dark panels, navy selected row, blue focus).
 * Search, pinning, copy, delete/undo, pause, selection mode and the
 * Quick Panel all work against the sample clips below.
 */
export function HeroAppMockup() {
  const [clips, setClips] = useState(initialClips)
  const [query, setQuery] = useState("")
  const [caseSensitive, setCaseSensitive] = useState(false)
  const [selectedId, setSelectedId] = useState(1)
  const [pinnedOnly, setPinnedOnly] = useState(false)
  const [paused, setPaused] = useState(false)
  const [richText, setRichText] = useState(true)
  const [selectMode, setSelectMode] = useState(false)
  const [checkedIds, setCheckedIds] = useState<number[]>([])
  const [trash, setTrash] = useState<Clip[]>([])
  const [status, setStatus] = useState<string | null>(null)
  const [quickPanelOpen, setQuickPanelOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  const visible = useMemo(() => {
    const q = query.trim()
    return clips.filter((clip) => {
      if (pinnedOnly && !clip.pinned) return false
      if (!q) return true
      const haystack = `${clip.title} ${clip.preview} ${clip.category}`
      return caseSensitive
        ? haystack.includes(q)
        : haystack.toLowerCase().includes(q.toLowerCase())
    })
  }, [clips, pinnedOnly, query, caseSensitive])

  const selected = visible.find((c) => c.id === selectedId) ?? visible[0]
  const pinnedCount = clips.filter((c) => c.pinned).length
  const totalBytes = clips.reduce((n, c) => n + c.sizeBytes, 0)

  const flash = (msg: string) => setStatus(msg)

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text)
      flash(msg)
    } catch {
      flash(msg)
    }
  }

  const copySelected = () => {
    if (!selected) return
    void copyText(selected.preview || selected.title, "Copied to clipboard")
  }

  const togglePin = (id: number) =>
    setClips((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    )

  const deleteClips = (ids: number[]) => {
    const doomed = clips.filter((c) => ids.includes(c.id))
    if (!doomed.length) return
    setTrash((prev) => [...doomed, ...prev])
    setClips((prev) => prev.filter((c) => !ids.includes(c.id)))
    setCheckedIds([])
    if (selectMode) setSelectMode(false)
    flash(`Deleted ${doomed.length} item${doomed.length > 1 ? "s" : ""}`)
  }

  const undoDelete = () => {
    if (!trash.length) return
    setClips((prev) => [...prev, ...trash].sort((a, b) => b.id - a.id))
    setTrash([])
    flash("Restored")
  }

  const toggleCheck = (id: number) =>
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  const rowClick = (clip: Clip) => {
    if (selectMode) toggleCheck(clip.id)
    else setSelectedId(clip.id)
  }

  // Esc closes Quick Panel / More menu
  useEffect(() => {
    if (!quickPanelOpen && !moreOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickPanelOpen(false)
        setMoreOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [quickPanelOpen, moreOpen])

  // Ctrl+F focuses the demo search, like in the app
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        const el = searchRef.current
        if (el && el.getBoundingClientRect().top < window.innerHeight) {
          e.preventDefault()
          el.focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const moreItems: { label: string; hint?: string; action: () => void }[] = [
    {
      label: "Export selected item",
      action: () => selected && void copyText(selected.preview, "Exported — copied selected text"),
    },
    { label: "Backup…", hint: "Ctrl+B", action: () => flash("Encrypted backup lives in the FyClip app") },
    { label: "Restore…", hint: "Ctrl+R", action: () => flash("Restore a password-protected backup in the app") },
    { label: "Snippets", action: () => flash("Snippets with variables like {{date}} live in the app") },
    { label: "Settings", action: () => flash("Settings are stored in config.json by the app") },
    { label: "Check for Updates…", action: () => flash("Updates are fetched from GitHub releases by the app") },
  ]

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-card text-left shadow-2xl shadow-black/30">
      {/* Title bar */}
      <div className="relative flex items-center bg-muted px-3 py-2">
        <p className="flex-1 text-center text-sm font-medium">
          FyClip - Clipboard Manager
        </p>
        <div className="absolute right-3 flex gap-1.5" aria-hidden="true">
          <span className="flex size-6 items-center justify-center rounded-full bg-app-btn text-muted-foreground">
            <Minus className="size-3.5" />
          </span>
          <span className="flex size-6 items-center justify-center rounded-full bg-app-btn text-muted-foreground">
            <Square className="size-3" />
          </span>
          <span className="flex size-6 items-center justify-center rounded-full bg-app-btn text-muted-foreground">
            <X className="size-3.5" />
          </span>
        </div>
      </div>

      {/* Menu bar (visual replica of the app) */}
      <div className="flex gap-4 border-b border-border px-3 py-1.5 text-sm text-muted-foreground" aria-hidden="true">
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>

      {/* Search row */}
      <div className="flex items-center gap-2.5 border-b border-border px-3 py-2.5">
        <span className="w-16 shrink-0 text-sm text-muted-foreground italic sm:w-20">
          {visible.length} result{visible.length === 1 ? "" : "s"}
        </span>
        <div className="relative flex-1">
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clipboard history...(Ctrl+F)"
            aria-label="Search sample clipboard history"
            className="h-9 w-full rounded-md border border-input bg-app-field pr-16 pl-3 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-ring focus:ring-1 focus:ring-ring"
          />
          <div className="absolute top-1/2 right-1 flex -translate-y-1/2 items-center gap-0.5">
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCaseSensitive((v) => !v)
                flash(
                  caseSensitive
                    ? "Search mode: case-insensitive (default)"
                    : "Search mode: case-sensitive"
                )
              }}
              aria-pressed={caseSensitive}
              title="Aa — toggle case-sensitive search (regex & fuzzy modes in the app)"
              className={cn(
                "flex h-7 items-center rounded px-1.5 text-sm font-semibold transition-colors",
                caseSensitive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              Aa
            </button>
          </div>
        </div>
      </div>

      {/* List + preview */}
      <div className="flex flex-col lg:flex-row">
        <ul
          className="max-h-72 min-w-0 flex-1 divide-y divide-border overflow-y-auto lg:max-h-80 lg:basis-[55%]"
          aria-label="Sample clipboard history"
        >
          <AnimatePresence initial={false}>
            {visible.map((clip) => {
              const Icon = categoryIcon[clip.category]
              const isSelected = selected?.id === clip.id
              const isChecked = checkedIds.includes(clip.id)
              return (
                <motion.li
                  key={clip.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <button
                    type="button"
                    onClick={() => rowClick(clip)}
                    aria-current={isSelected && !selectMode}
                    className={cn(
                      "flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors",
                      isSelected && !selectMode
                        ? "bg-selected text-foreground dark:text-white"
                        : "hover:bg-muted"
                    )}
                  >
                    {selectMode ? (
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border",
                          isChecked
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-transparent"
                        )}
                      >
                        {isChecked && <Check className="size-3.5" />}
                      </span>
                    ) : (
                      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-medium">{clip.title}</span>
                        {clip.pinned && (
                          <Pin className="size-3.5 shrink-0 fill-current" aria-label="Pinned" />
                        )}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block truncate text-xs italic",
                          isSelected && !selectMode ? "text-muted-foreground dark:text-white/70" : "text-muted-foreground"
                        )}
                      >
                        {clip.category} · {clip.copiedAt} · {clip.ago} · {clip.size}
                        {clip.copies > 1 ? ` · ×${clip.copies} copies` : ""}
                      </span>
                    </span>
                    {!selectMode && (
                      <span
                        className={cn(
                          "mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border",
                          isSelected
                            ? "border-foreground/60 dark:border-white/80"
                            : "border-muted-foreground/50"
                        )}
                        aria-hidden="true"
                      >
                        {isSelected && <span className="size-2 rounded-full bg-foreground dark:bg-white" />}
                      </span>
                    )}
                  </button>
                </motion.li>
              )
            })}
          </AnimatePresence>
          {visible.length === 0 && (
            <li className="px-4 py-10 text-center text-sm text-muted-foreground">
              No matching items.{" "}
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setPinnedOnly(false)
                }}
                className="font-medium text-link underline-offset-2 hover:underline"
              >
                Clear search
              </button>
            </li>
          )}
        </ul>

        {/* Preview pane */}
        <div className="min-w-0 flex-1 border-t border-border px-4 py-3 lg:border-t-0 lg:border-l">
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="checkbox"
              aria-checked={richText}
              onClick={() => setRichText((v) => !v)}
              className={cn(
                "flex size-4.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                richText
                  ? "border-transparent bg-[#296ff6] text-white"
                  : "border-input bg-transparent"
              )}
            >
              {richText && <Check className="size-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setRichText((v) => !v)}
              aria-pressed={richText}
              className="text-sm"
            >
              Render rich text
            </button>
            <button
              type="button"
              onClick={copySelected}
              disabled={!selected}
              aria-label="Copy selected item"
              className="ml-auto flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
            >
              <Copy className="size-4.5" />
            </button>
          </div>

          {selected ? (
            <div className="mt-3">
              <p className="text-base font-bold break-words">{selected.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground italic">
                Copied: {selected.copiedAt}
              </p>
              {selected.category === "Image" ? (
                <div className="mt-4 flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-md border border-border bg-muted text-muted-foreground">
                  <ImageIcon className="size-10" />
                  <p className="px-4 text-center text-xs">{selected.preview}</p>
                </div>
              ) : (
                <p
                  className={cn(
                    "mt-4 break-words whitespace-pre-wrap",
                    richText && selected.category !== "Code"
                      ? "text-sm leading-relaxed"
                      : "font-mono text-xs leading-relaxed text-muted-foreground"
                  )}
                >
                  {selected.preview}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">
              Select an item to preview it here.
            </p>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="relative border-t border-border px-3 pt-3 pb-2">
        {selectMode ? (
          <div className="flex gap-2">
            <ToolbarButton
              icon={Check}
              label="Select all"
              onClick={() => setCheckedIds(visible.map((c) => c.id))}
            />
            <ToolbarButton
              icon={Pin}
              label="Pin"
              disabled={checkedIds.length === 0}
              onClick={() => {
                setClips((prev) =>
                  prev.map((c) => (checkedIds.includes(c.id) ? { ...c, pinned: true } : c))
                )
                flash(`Pinned ${checkedIds.length} item${checkedIds.length > 1 ? "s" : ""}`)
              }}
            />
            <ToolbarButton
              icon={Trash2}
              label={`Delete${checkedIds.length ? ` (${checkedIds.length})` : ""}`}
              disabled={checkedIds.length === 0}
              onClick={() => deleteClips(checkedIds)}
            />
            <ToolbarButton
              icon={X}
              label="Cancel"
              onClick={() => {
                setSelectMode(false)
                setCheckedIds([])
              }}
            />
          </div>
        ) : (
          <div className="flex gap-2">
            <ToolbarButton icon={Copy} label="Copy" disabled={!selected} onClick={copySelected} />
            <ToolbarButton
              icon={Pin}
              label="Pin"
              disabled={!selected}
              active={Boolean(selected?.pinned)}
              onClick={() => selected && togglePin(selected.id)}
            />
            <ToolbarButton
              icon={Trash2}
              label="Delete"
              disabled={!selected}
              onClick={() => selected && deleteClips([selected.id])}
            />
            <ToolbarButton
              icon={Circle}
              label="Pinned Only"
              active={pinnedOnly}
              onClick={() => setPinnedOnly((v) => !v)}
            />
            <ToolbarButton
              icon={paused ? Play : Pause}
              label={paused ? "Resume" : "Pause"}
              active={paused}
              onClick={() => {
                setPaused((v) => !v)
                flash(paused ? "Capture resumed" : "Capture paused (default 5 minutes)")
              }}
            />
            <ToolbarButton
              icon={Search}
              label="Quick Panel"
              onClick={() => setQuickPanelOpen(true)}
            />
            <ToolbarButton
              icon={Square}
              label="Select"
              active={selectMode}
              onClick={() => {
                setSelectMode(true)
                setCheckedIds(selected ? [selected.id] : [])
              }}
            />
            <ToolbarButton
              icon={MoreHorizontal}
              label="More"
              active={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
            />
          </div>
        )}

        {/* More menu */}
        <AnimatePresence>
          {moreOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute right-3 bottom-14 z-20 w-64 overflow-hidden rounded-md border border-border bg-popover shadow-xl shadow-black/30"
              role="menu"
              aria-label="More actions"
            >
              {moreItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    item.action()
                    setMoreOpen(false)
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                >
                  {item.label}
                  {item.hint && (
                    <span className="text-xs text-muted-foreground">{item.hint}</span>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border px-3 py-1.5 text-xs text-muted-foreground">
        {status && <span className="font-medium text-foreground">{status}</span>}
        {status && <span aria-hidden="true">|</span>}
        <span>
          Total: {clips.length} | Pinned: {pinnedCount} | Showing: {visible.length}
        </span>
        <span aria-hidden="true">|</span>
        <span>Last copied: {selected ? selected.copiedAt.slice(11) : "—"}</span>
        <span aria-hidden="true">|</span>
        <span>Storage: {formatStorage(totalBytes)}</span>
        {paused && (
          <>
            <span aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1 font-medium text-link">
              <Pause className="size-3" /> Paused
            </span>
          </>
        )}
        {trash.length > 0 && (
          <button
            type="button"
            onClick={undoDelete}
            className="ml-auto inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold text-link underline-offset-2 hover:underline"
          >
            <Undo2 className="size-3.5" /> Undo
          </button>
        )}
      </div>

      {/* Quick Panel overlay */}
      <AnimatePresence>
        {quickPanelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 flex items-start justify-center bg-black/60 p-4 pt-16"
            onClick={() => setQuickPanelOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Quick Panel"
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-md overflow-hidden rounded-md border border-border bg-popover shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <p className="text-sm font-semibold">
                  Quick Panel{" "}
                  <span className="font-normal text-muted-foreground">
                    · Ctrl+Shift+V / F1 in the app
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setQuickPanelOpen(false)}
                  aria-label="Close Quick Panel"
                  className="flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
              <ul className="max-h-72 overflow-y-auto py-1">
                {visible.map((clip) => (
                  <li key={clip.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(clip.id)
                        void copyText(clip.preview, "Copied to clipboard")
                        setQuickPanelOpen(false)
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                    >
                      {ReactIcon(clip.category)}
                      <span className="min-w-0 flex-1 truncate">{clip.title}</span>
                      {clip.pinned && <Pin className="size-3.5 shrink-0" />}
                    </button>
                  </li>
                ))}
                {visible.length === 0 && (
                  <li className="px-4 py-6 text-center text-sm text-muted-foreground">
                    Nothing to show
                  </li>
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ReactIcon(category: Category) {
  const Icon = categoryIcon[category]
  return <Icon className="size-4 shrink-0 text-muted-foreground" />
}
