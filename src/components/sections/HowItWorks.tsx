"use client"

import { motion } from "framer-motion"
import { Copy, Search, ClipboardPaste, ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/container"

const steps = [
  {
    number: "01",
    icon: Copy,
    title: "Copy as usual",
    description:
      "Capture is automatic for text, images, HTML and files — with clipboard size limits, background image thumbnails, and hash-based duplicate detection.",
    shortcut: "Tray icon shows recent items",
  },
  {
    number: "02",
    icon: Search,
    title: "Find it in the list",
    description:
      "Press Ctrl+F and type. Results are debounced with a live count; switch modes with Aa, sort or filter by date, pin what you reuse.",
    shortcut: "Ctrl+F · ↑ ↓ navigate · Home/End",
  },
  {
    number: "03",
    icon: ClipboardPaste,
    title: "Copy it back",
    description:
      "Enter or Ctrl+C copies the selected item. Ctrl+Enter copies and hides the window, and the Quick Panel puts your history one hotkey away in any app.",
    shortcut: "Enter / Ctrl+C · Ctrl+Enter · Ctrl+Shift+V",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-muted/40 py-20 lg:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold tracking-wide text-link uppercase">
            How it works
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Copy, search, copy back
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The app&apos;s own shortcuts and workflow — nothing extra to learn.
          </p>
        </motion.div>

        <div className="relative mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-glow relative rounded-md border border-border bg-card p-6"
            >
              <span className="absolute top-5 right-6 font-mono text-sm font-bold text-muted-foreground/50">
                {step.number}
              </span>
              <span className="flex size-11 items-center justify-center rounded-md bg-muted text-link">
                <step.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              <p className="mt-4 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
                {step.shortcut}
              </p>
              {i < steps.length - 1 && (
                <ArrowRight
                  className="absolute top-1/2 -right-3.5 z-10 hidden size-5 -translate-y-1/2 text-muted-foreground md:block"
                  aria-hidden="true"
                />
              )}
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
