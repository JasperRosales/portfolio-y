import { motion } from "framer-motion"

import { experienceData } from "@/data/experience"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function ExperienceSection() {
  return (
    <motion.section
      className="space-y-4 sm:space-y-6"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.5, ease: easing }}
    >
      <h2 className="text-xl font-medium sm:text-2xl">{experienceData.title}</h2>
      <div className="grid gap-3 sm:gap-4">
        {experienceData.items.map((experience, index) => (
          <motion.article
            key={experience.role}
            className="grid gap-2 border border-border bg-background p-4 sm:grid-cols-[170px_1fr] sm:gap-5 sm:p-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.4, ease: easing, delay: index * 0.05 }}
          >
            <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{experience.period}</p>
            <div className="space-y-2">
              <h3 className="text-base font-medium sm:text-lg">
                {experience.role} · {experience.company}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{experience.details}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
