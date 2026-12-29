import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Screenshots } from "@/components/sections/Screenshots"
import { Download } from "@/components/sections/Download"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import { BackToTop } from "@/components/ui/back-to-top"
import { siteConfig } from "@/lib/constants"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FyClip - Advanced Clipboard Manager for Linux, Windows & macOS",
  description:
    "A desktop clipboard manager for text, images, HTML, and files, built with Go and Fyne. Searchable history, pinning, snippets, and encrypted local storage. Free download for Linux, Windows, and macOS.",
  openGraph: {
    title: "FyClip - Advanced Clipboard Manager",
    description:
      "Free, open-source clipboard manager for text, images, HTML, and files.",
    type: "website",
  },
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FyClip",
    applicationCategory: "Productivity",
    description:
      "Desktop clipboard manager for text, images, HTML, and files, built with Go and Fyne. Searchable history, pinning, snippets, and AES-256-GCM encrypted local storage.",
    url: siteConfig.url,
    author: {
      "@type": "Person",
      name: "Sarwar Hridoy",
      url: "https://github.com/Sarwarhridoy4",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    operatingSystem: ["Linux", "Windows", "macOS"],
    downloadUrl: `${siteConfig.links.github}/releases`,
    sameAs: [siteConfig.links.github],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />
      <Hero />
      <Features />
      <HowItWorks />
      <Screenshots />
      <Download />
      <FAQ />
      <CTA />
      <BackToTop />
    </>
  )
}
