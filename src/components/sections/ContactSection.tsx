import { motion } from "framer-motion"

import { contactData } from "@/data/contact"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function ContactSection() {
  return (
    <motion.section
      className="space-y-4 border border-border bg-background p-4 sm:space-y-6 sm:p-5"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.45, ease: easing }}
    >
      <h2 className="text-xl font-medium sm:text-2xl">{contactData.title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{contactData.intro}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {contactData.items.map((item, index) => (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="space-y-1 border border-border bg-background p-3 transition-colors hover:bg-muted/40"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.35, ease: easing, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
          >
            <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{item.label}</p>
            <p className="text-sm">{item.value}</p>
          </motion.a>
        ))}
      </div>
    </motion.section>
  )
}
