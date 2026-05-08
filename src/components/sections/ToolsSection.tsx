import { motion } from "framer-motion"

import { toolsData } from "@/data/tools"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function ToolsSection() {
  return (
    <motion.article
      className="space-y-3 border border-border bg-background p-4 sm:p-5"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      transition={{ duration: 0.45, ease: easing }}
    >
      <h2 className="text-xl font-medium sm:text-2xl">{toolsData.title}</h2>
      <div className="flex flex-wrap gap-2">
        {toolsData.items.map((tool, index) => (
          <motion.span
            key={tool}
            className="border border-border bg-background px-3 py-1.5 text-xs tracking-wide uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.3, ease: easing, delay: index * 0.04 }}
            whileHover={{ y: -1 }}
          >
            {tool}
          </motion.span>
        ))}
      </div>
    </motion.article>
  )
}
