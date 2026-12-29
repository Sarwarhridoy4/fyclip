"use client"

import { motion } from "framer-motion"
import {
  Download,
  Sparkles,
  Check,
  ShieldCheck,
  Zap,
  Monitor,
  Apple,
  Terminal,
} from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { HeroAppMockup } from "./HeroAppMockup"
import { siteConfig } from "@/lib/constants"

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

const platforms = [
  { name: "Windows", detail: "10 / 11", icon: Monitor },
  { name: "macOS", detail: "Intel & Apple Silicon", icon: Apple },
  { name: "Linux", detail: ".deb · .rpm · AppImage · Snap", icon: Terminal },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid mask-fade-y absolute inset-0 opacity-70" />
        <div className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-violet-500/25 to-cyan-400/25 blur-3xl dark:from-indigo-500/20 dark:via-violet-500/20 dark:to-cyan-400/15" />
        <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute top-64 -right-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <Container className="pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 py-1.5 pr-3.5 pl-1.5 text-sm font-medium shadow-sm backdrop-blur transition-colors hover:border-primary/40"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                <Sparkles className="size-3" />
                New
              </span>
              Free &amp; open-source for Windows, macOS &amp; Linux
            </a>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Your clipboard,
            <br />
            <span className="text-gradient">supercharged.</span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl"
          >
            FyClip remembers everything you copy — text, code, links, images and
            files — so you can search it, pin it and paste it back in one click.
            Unlimited history. Zero clutter. Private by default.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#download"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-7 text-base font-semibold text-white shadow-xl shadow-violet-600/30 transition hover:shadow-2xl hover:shadow-violet-600/40 hover:brightness-110 sm:w-auto"
            >
              <Download className="size-5" />
              Download FyClip free
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background/80 px-7 text-base font-semibold backdrop-blur transition-colors hover:bg-muted sm:w-auto"
            >
              <GithubIcon className="size-5" />
              Star on GitHub
            </a>
          </motion.div>

          <motion.ul
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            {["Free & open-source", "No account needed", "Works offline — data stays on your device"].map(
              (t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-emerald-500" />
                  {t}
                </li>
              )
            )}
          </motion.ul>
        </div>

        {/* Interactive product preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="relative mx-auto mt-14 max-w-5xl lg:mt-16"
        >
          <div
            className="absolute -inset-x-8 -top-10 h-40 bg-gradient-to-r from-indigo-500/25 via-violet-500/25 to-cyan-400/25 blur-3xl"
            aria-hidden="true"
          />
          <HeroAppMockup />

          {/* Floating highlights */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-5 -right-3 hidden items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl lg:flex xl:-right-10"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <ShieldCheck className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold">Sensitive clip protected</span>
              <span className="block text-[11px] text-muted-foreground">
                Auto-detected &amp; hidden
              </span>
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl lg:flex xl:-left-10"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
              <Zap className="size-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold">Instant search</span>
              <span className="block text-[11px] text-muted-foreground">
                Find any copy in milliseconds
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* Platform strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-3"
        >
          {platforms.map(({ name, detail, icon: Icon }) => (
            <a
              key={name}
              href="#download"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3.5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-violet-600/10"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 text-primary">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-sm font-semibold">{name}</span>
                <span className="block truncate text-xs text-muted-foreground">{detail}</span>
              </span>
            </a>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
