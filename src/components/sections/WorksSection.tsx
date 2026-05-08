import { motion } from "framer-motion"

import { worksData } from "@/data/works"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function WorksSection() {
  return (
    <motion.section
      className="space-y-4 sm:space-y-6"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.5, ease: easing }}
    >
      <div className="flex items-end justify-between gap-3">
        <h2 className="text-xl font-medium sm:text-2xl">{worksData.title}</h2>
        <span className="text-xs text-muted-foreground uppercase">{worksData.subtitle}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {worksData.items.map((work, index) => (
          <motion.article
            key={work.title}
            className="space-y-3 border border-border bg-background p-4 sm:p-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.4, ease: easing, delay: index * 0.06 }}
          >
            <div className="overflow-hidden border border-border">
              <motion.img
                src={work.imageUrl}
                alt={work.title}
                className="h-44 w-full object-cover sm:h-52"
                loading="lazy"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3, ease: easing }}
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-medium sm:text-lg">{work.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{work.summary}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
