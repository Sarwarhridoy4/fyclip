"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, MessageCircleQuestion, ArrowUpRight } from "lucide-react"
import { Container } from "@/components/ui/container"
import { GithubIcon } from "@/components/ui/github-icon"
import { faqs, siteConfig } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          {/* Intro column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold tracking-widest text-primary uppercase">
                FAQ
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Installation, security and updating — answered from the app’s own documentation.
              </p>

              <div className="mt-8 rounded-md border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-md bg-muted text-link">
                  <MessageCircleQuestion className="size-5.5" />
                </span>
                <h3 className="mt-4 font-bold tracking-tight">Still stuck?</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Open an issue on GitHub — bug reports, questions and feature
                  requests are all welcome.
                </p>
                <a
                  href={`${siteConfig.links.github}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                >
                  <GithubIcon className="size-4" />
                  Ask on GitHub
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const open = openIndex === index
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={cn(
                    "overflow-hidden rounded-md border bg-card transition-colors",
                    open ? "border-primary" : "border-border"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                  >
                    <span className="font-semibold tracking-tight">{faq.question}</span>
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        open
                          ? "rotate-180 bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 leading-relaxed text-muted-foreground sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
