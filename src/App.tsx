import { lazy, Suspense, type ComponentType } from "react"
import { motion } from "framer-motion"

import { easing } from "@/lib/motion"

function safeErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  if (typeof error === "string") return error
  return "Unknown lazy-load error"
}

function lazySection(loader: () => Promise<{ default: ComponentType }>) {
  return lazy(() =>
    loader().catch((error: unknown) => {
      throw new Error(safeErrorMessage(error))
    })
  )
}

const HeroSection = lazySection(() => import("./components/sections/HeroSection"))
const AboutSection = lazySection(() => import("./components/sections/AboutSection"))
const ToolsSection = lazySection(() => import("./components/sections/ToolsSection"))
const WorksSection = lazySection(() => import("./components/sections/WorksSection"))
const ExperienceSection = lazySection(() => import("./components/sections/ExperienceSection"))
const ContactSection = lazySection(() => import("./components/sections/ContactSection"))

function SectionFallback({ className }: { className?: string }) {
  return (
    <section className={className}>
      <div className="grid min-h-32 place-items-center border border-border p-4 text-xs tracking-wide text-muted-foreground uppercase">
        Loading section...
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="relative min-h-svh bg-background px-5 py-8 sm:px-8 sm:py-12">
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 0px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 0px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <motion.main
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-14"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: easing }}
      >
        <Suspense fallback={<SectionFallback />}>
          <HeroSection />
        </Suspense>
        <section className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          <Suspense fallback={<SectionFallback className="lg:col-span-1" />}>
            <AboutSection />
          </Suspense>
          <Suspense fallback={<SectionFallback className="lg:col-span-1" />}>
            <ToolsSection />
          </Suspense>
        </section>
        <Suspense fallback={<SectionFallback />}>
          <WorksSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ExperienceSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>
      </motion.main>
    </div>
  )
}
