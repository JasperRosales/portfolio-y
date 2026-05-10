import { motion } from "framer-motion"

import { heroData } from "@/data/hero"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function HeroSection() {
  return (
    <motion.section
      className="grid gap-6 border border-border bg-background p-5 sm:p-8 lg:grid-cols-[1fr_280px]"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.5, ease: easing }}
    >
      <motion.div
        className="space-y-4"
        variants={fadeInUp}
        transition={{ duration: 0.45, ease: easing, delay: 0.05 }}
      >
        <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
          {heroData.label}
        </p>
        <h1 className="max-w-xl text-3xl leading-tight font-medium sm:text-4xl">
          {heroData.headline}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          I’m <span className="font-semibold">Jasper Rosales</span>,{" "}
          {heroData.description}
        </p>{" "}
      </motion.div>
      <motion.div
        className="overflow-hidden border border-border"
        initial={{ opacity: 0, scale: 1.03 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewportSettings}
        transition={{ duration: 0.55, ease: easing }}
      >
        <motion.img
          src={heroData.image.src}
          alt={heroData.image.alt}
          className="h-full min-h-60 w-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3, ease: easing }}
        />
      </motion.div>
    </motion.section>
  )
}
