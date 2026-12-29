"use client"

import { motion } from "framer-motion"
import { Download, Check, Monitor, Apple, Terminal } from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { HeroAppMockup } from "./HeroAppMockup"
import { siteConfig } from "@/lib/constants"

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

const platforms = [
  { name: "Windows", detail: "Installer from GitHub releases", icon: Monitor },
  { name: "macOS", detail: "Package from GitHub releases", icon: Apple },
  { name: "Linux", detail: ".deb · AppImage · tarball", icon: Terminal },
]

export function Hero() {
  return (
    <section className="border-b border-border">
      <Container className="pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.4 }}
            className="text-sm font-semibold tracking-wide text-link uppercase"
          >
            Go + Fyne desktop app · MIT Licence
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            FyClip — Clipboard Manager
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground"
          >
            A desktop clipboard manager for text, images, HTML, and files.
            Searchable history with pinning, snippets and bulk actions —
            stored locally and encrypted at rest with AES-256-GCM.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#download"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
            >
              <Download className="size-5" />
              Download FyClip
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-6 text-base font-semibold transition-colors hover:bg-muted sm:w-auto"
            >
              <GithubIcon className="size-5" />
              View source on GitHub
            </a>
          </motion.div>

          <motion.ul
            {...fadeUp}
            transition={{ duration: 0.4, delay: 0.28 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            {[
              "Linux · Windows · macOS",
              "History stays on your device",
              "No account, no sync server",
            ].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-link" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* App window recreation */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <HeroAppMockup />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Interactive recreation of the FyClip window with sample clips —
            try searching, pinning, pausing capture, or opening the Quick Panel.
            Shortcuts match the app (Ctrl+F search, Ctrl+Shift+V Quick Panel).
          </p>
        </motion.div>

        {/* Platform strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3"
        >
          {platforms.map(({ name, detail, icon: Icon }) => (
            <a
              key={name}
              href="#download"
              className="card-glow flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-sm font-semibold">{name}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {detail}
                </span>
              </span>
            </a>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
