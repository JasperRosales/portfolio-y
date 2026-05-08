import { motion } from "framer-motion"

import { aboutData } from "@/data/about"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function AboutSection() {
  return (
    <motion.article
      className="space-y-3 border border-border bg-background p-4 sm:p-5"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.45, ease: easing }}
    >
      <h2 className="text-xl font-medium sm:text-2xl">{aboutData.title}</h2>
      {aboutData.paragraphs.map((paragraph) => (
        <motion.p
          key={paragraph}
          className="text-sm leading-relaxed text-muted-foreground sm:text-base"
          variants={fadeInUp}
          transition={{ duration: 0.4, ease: easing }}
        >
          {paragraph}
        </motion.p>
      ))}
    </motion.article>
  )
}
