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
      "Press Ctrl/Cmd + C in any app. FyClip quietly captures text, code, links, images and files in the background — no workflow change needed.",
  },
  {
    number: "02",
    icon: Search,
    title: "Find it in an instant",
    description:
      "Open FyClip and search across your entire history. Filter by type, pin the keepers, tag them, or mark them as favourites.",
  },
  {
    number: "03",
    icon: ClipboardPaste,
    title: "Paste & go",
    description:
      "Pick the clip and it's back on your clipboard, formatting intact — ready to drop into your document, editor or chat.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            How it works
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Copy. Find. <span className="text-gradient">Paste.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three seconds to learn, a lifetime of not losing things you copied.
          </p>
        </motion.div>

        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* connector line */}
          <div
            className="absolute top-16 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.12 }}
              className="card-glow relative rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <span className="absolute top-5 right-6 font-mono text-sm font-bold text-muted-foreground/40">
                {step.number}
              </span>
              <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25">
                <step.icon className="size-7" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
              {i < steps.length - 1 && (
                <ArrowRight
                  className="absolute top-1/2 -right-4 z-10 hidden size-6 -translate-y-1/2 text-primary/50 md:block"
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
