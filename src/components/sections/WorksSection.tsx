import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

import { worksData } from "@/data/works"
import { Button } from "@/components/ui/button"
import { easing, fadeInUp, viewportSettings } from "@/lib/motion"

export default function WorksSection() {
  const categories = ["All", ...worksData.categories]
  const [activeCategory, setActiveCategory] = useState("All")
  const [fullscreenWork, setFullscreenWork] = useState<(typeof worksData.items)[number] | null>(null)
  const filteredWorks =
    activeCategory === "All"
      ? worksData.items
      : worksData.items.filter((work) => work.category === activeCategory)

  useEffect(() => {
    if (!fullscreenWork) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFullscreenWork(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleEscape)
    }
  }, [fullscreenWork])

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
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter works by category">
        {categories.map((category) => {
          const isActive = activeCategory === category

          return (
            <Button
              key={category}
              type="button"
              size="xs"
              variant={isActive ? "secondary" : "outline"}
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className="uppercase tracking-[0.14em]"
            >
              {category}
            </Button>
          )
        })}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredWorks.map((work, index) => (
          <motion.article
            key={work.title}
            className="space-y-3 border border-border bg-background p-4 sm:p-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.4, ease: easing, delay: index * 0.06 }}
          >
            <div className="overflow-hidden border border-border">
              <button
                type="button"
                className="block w-full cursor-zoom-in"
                onClick={() => setFullscreenWork(work)}
                aria-label={`View ${work.title} in fullscreen`}
              >
                <motion.img
                  src={work.imageUrl}
                  alt={work.title}
                  className="h-44 w-full object-cover sm:h-52"
                  loading="lazy"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3, ease: easing }}
                />
              </button>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-medium sm:text-lg">{work.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{work.summary}</p>
              {work.link ? (
                <Button
                  asChild
                  size="xs"
                  variant="outline"
                  className="uppercase tracking-[0.14em]"
                >
                  <a href={work.link} target="_blank" rel="noreferrer">
                    Visit website
                  </a>
                </Button>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {fullscreenWork ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenWork(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${fullscreenWork.title} fullscreen image`}
          >
            <button
              type="button"
              onClick={() => setFullscreenWork(null)}
              className="absolute top-4 right-4 border border-white/40 px-3 py-1 text-sm font-medium text-white hover:bg-white/10"
              aria-label="Close fullscreen image"
            >
              Close
            </button>
            <motion.img
              src={fullscreenWork.imageUrl}
              alt={fullscreenWork.title}
              className="max-h-[90vh] max-w-full object-contain"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: easing }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  )
}
