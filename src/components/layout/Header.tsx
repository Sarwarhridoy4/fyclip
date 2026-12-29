"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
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

const emptySubscribe = () => () => {}

function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const options = [
    { value: "light", label: "Light mode", icon: Sun },
    { value: "dark", label: "Dark mode", icon: Moon },
    { value: "system", label: "System mode", icon: Monitor },
  ] as const

  const effective =
    !mounted || theme === "system" || !theme ? resolvedTheme : theme

  return (
    <div
      role="group"
      aria-label="Theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border bg-muted p-0.5",
        className
      )}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const isActive =
          value === "system"
            ? mounted && theme === "system"
            : mounted && theme !== "system" && effective === value
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={isActive}
            suppressHydrationWarning
            className={cn(
              "flex size-8 items-center justify-center rounded transition-colors",
              isActive
                ? "bg-card text-foreground shadow-sm ring-1 ring-border"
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
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled || mobileMenuOpen
          ? "border-border bg-background/95 backdrop-blur"
          : "border-transparent bg-background/80 backdrop-blur"
      )}
    >
      <Container>
        <nav
          className="flex h-14 items-center justify-between gap-3"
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
              width={32}
              height={32}
              className="size-8 rounded-md"
              priority
            />
            <span className="text-[17px] font-bold tracking-tight">FyClip</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              <GithubIcon className="size-4" />
              <span className="hidden xl:inline">GitHub</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Star className="size-3.5 fill-primary text-primary" />
                {stars !== null ? formatCount(stars) : "Star"}
              </span>
            </a>
            <ThemeToggle />
            <a
              href="#download"
              className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Download className="size-4" />
              Download
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md border border-border bg-card lg:hidden"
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
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <Container className="py-3">
              <div className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-2.5 border-t border-border pt-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-sm font-medium text-muted-foreground">
                    Theme
                  </span>
                  <ThemeToggle />
                </div>
                <a
                  href="#download"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary text-base font-semibold text-primary-foreground"
                >
                  <Download className="size-5" />
                  Download FyClip
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-card text-base font-semibold"
                >
                  <GithubIcon className="size-5" />
                  Star on GitHub
                  {stars !== null && (
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="size-4 fill-primary text-primary" />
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
