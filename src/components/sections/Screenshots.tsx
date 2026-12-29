"use client"

import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
  ImageOff,
  ArrowUpRight,
} from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { getScreenshots, type GitHubContent } from "@/lib/github"
import { siteConfig } from "@/lib/constants"
import { cn } from "@/lib/utils"
import Image from "next/image"

function humanize(name: string) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()
}

export function Screenshots() {
  const [screenshots, setScreenshots] = useState<GitHubContent[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    getScreenshots()
      .then((data) => {
        if (alive) setScreenshots(data)
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const nextSlide = useCallback(() => {
    if (!screenshots.length) return
    setCurrentIndex((p) => (p + 1) % screenshots.length)
  }, [screenshots.length])

  const prevSlide = useCallback(() => {
    if (!screenshots.length) return
    setCurrentIndex((p) => (p - 1 + screenshots.length) % screenshots.length)
  }, [screenshots.length])

  // Keyboard support in lightbox
  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false)
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [lightboxOpen, nextSlide, prevSlide])

  const heading = (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="text-xs font-bold tracking-widest text-primary uppercase">
          Screenshots
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          See it <span className="text-gradient">in action</span>
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          A clean, fast interface that stays out of your way — until you need it.
        </p>
      </div>
      {!loading && screenshots.length > 1 && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous screenshot"
            className="flex size-11 items-center justify-center rounded-full border border-border bg-card shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next screenshot"
            className="flex size-11 items-center justify-center rounded-full border border-border bg-card shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  )

  return (
    <section id="screenshots" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        {heading}

        <div className="mt-10">
          {loading ? (
            <div
              className="aspect-video w-full animate-pulse rounded-3xl border border-border bg-muted"
              role="status"
              aria-label="Loading screenshots"
            />
          ) : screenshots.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <ImageOff className="size-7" />
              </span>
              <h3 className="mt-4 text-lg font-bold">Screenshots coming soon</h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-muted-foreground">
                We couldn&apos;t load the in-app screenshots right now. You can
                explore the app, its source and releases directly on GitHub.
              </p>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:brightness-110"
              >
                <GithubIcon className="size-4" />
                View on GitHub
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-violet-600/5"
              >
                <div className="relative aspect-video w-full">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.button
                      key={currentIndex}
                      type="button"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setLightboxOpen(true)}
                      className="absolute inset-0 cursor-zoom-in"
                      aria-label={`Enlarge screenshot: ${humanize(screenshots[currentIndex].name)}`}
                    >
                      {screenshots[currentIndex].download_url && (
                        <Image
                          src={screenshots[currentIndex].download_url}
                          alt={humanize(screenshots[currentIndex].name)}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
                          priority={currentIndex === 0}
                        />
                      )}
                      <span className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                        <Expand className="size-3.5" /> Click to enlarge
                      </span>
                    </motion.button>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Caption + counter */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={screenshots[currentIndex].name}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium"
                  >
                    {humanize(screenshots[currentIndex].name)}
                  </motion.p>
                </AnimatePresence>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {currentIndex + 1} / {screenshots.length}
                </p>
              </div>

              {/* Thumbnails */}
              {screenshots.length > 1 && (
                <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
                  {screenshots.map((shot, i) => (
                    <button
                      key={shot.path}
                      type="button"
                      onClick={() => setCurrentIndex(i)}
                      aria-label={`Show screenshot ${i + 1}: ${humanize(shot.name)}`}
                      aria-current={i === currentIndex}
                      className={cn(
                        "relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl border transition-all sm:w-44",
                        i === currentIndex
                          ? "border-primary ring-2 ring-primary/40 ring-offset-2 ring-offset-background"
                          : "border-border opacity-60 hover:opacity-100"
                      )}
                    >
                      {shot.download_url && (
                        <Image
                          src={shot.download_url}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="176px"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && screenshots[currentIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot viewer"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close viewer"
            >
              <X className="size-5" />
            </button>
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    prevSlide()
                  }}
                  className="absolute left-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    nextSlide()
                  }}
                  className="absolute right-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
            <motion.figure
              key={screenshots[currentIndex].path}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                {screenshots[currentIndex].download_url && (
                  <Image
                    src={screenshots[currentIndex].download_url}
                    alt={humanize(screenshots[currentIndex].name)}
                    fill
                    className="object-contain"
                    sizes="100vw"
                  />
                )}
              </div>
              <figcaption className="mt-3 text-center text-sm text-white/80">
                {humanize(screenshots[currentIndex].name)} · {currentIndex + 1} of{" "}
                {screenshots.length}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
