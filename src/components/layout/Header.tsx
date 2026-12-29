"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, Sun, Moon, Monitor, Star, Download } from "lucide-react"
import { useTheme } from "next-themes"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/constants"
import { getRepoInfo } from "@/lib/github"

const navigation = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#how-it-works" },
  { name: "Screenshots", href: "#screenshots" },
  { name: "Download", href: "#download" },
  { name: "FAQ", href: "#faq" },
]

function formatCount(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`
  return String(n)
}

function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const options = [
    { value: "light", label: "Light mode", icon: Sun },
    { value: "dark", label: "Dark mode", icon: Moon },
    { value: "system", label: "System mode", icon: Monitor },
  ] as const

  const active = mounted ? theme : undefined
  const effective = active === "system" || !active ? resolvedTheme : active

  return (
    <div
      role="group"
      aria-label="Theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border bg-muted/70 p-1",
        className
      )}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const isActive =
          value === "light" || value === "dark"
            ? mounted && effective === value && active !== "system"
            : mounted && active === "system"
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={isActive}
            suppressHydrationWarning
            className={cn(
              "flex size-8 items-center justify-center rounded-full transition-all",
              isActive
                ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="size-4" />
          </button>
        )
      })}
    </div>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [stars, setStars] = useState<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    let alive = true
    getRepoInfo()
      .then((info) => {
        if (alive && info?.stargazers_count) setStars(info.stargazers_count)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || mobileMenuOpen
          ? "border-b border-border bg-background/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl"
          : "border-b border-transparent bg-background/60 backdrop-blur-md"
      )}
    >
      <Container>
        <nav
          className="flex h-16 items-center justify-between gap-3"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="FyClip — home"
          >
            <Image
              src="/images/icon.png"
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-[10px] shadow-md shadow-violet-600/20"
              priority
            />
            <span className="text-lg font-extrabold tracking-tight">
              Fy<span className="text-gradient">Clip</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background px-3.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <GithubIcon className="size-4" />
              <span className="hidden xl:inline">GitHub</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {stars !== null ? formatCount(stars) : "Star"}
              </span>
            </a>
            <ThemeToggle />
            <a
              href="#download"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
            >
              <Download className="size-4" />
              Download
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl border border-border bg-background lg:hidden"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>
                <a
                  href="#download"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-base font-semibold text-white shadow-lg shadow-violet-600/25"
                >
                  <Download className="size-5" />
                  Download FyClip
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background text-base font-semibold"
                >
                  <GithubIcon className="size-5" />
                  Star on GitHub
                  {stars !== null && (
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                      {formatCount(stars)}
                    </span>
                  )}
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
