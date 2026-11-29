import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, BookOpen, HandHeart, Scale, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

const icons = [BookOpen, Scale, BadgeCheck, ShieldCheck, HandHeart]

export function Awareness() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState(0)

  function updateActiveCard() {
    const carousel = carouselRef.current
    if (!carousel) return
    const card = carousel.querySelector<HTMLElement>('[data-awareness-card]')
    if (!card) return
    const cardWidth = card.offsetWidth + 12
    setActiveCard(Math.min(siteContent.awareness.length - 1, Math.round(carousel.scrollLeft / cardWidth)))
  }

  return (
    <section className="section-pad border-y border-gold/10 bg-[linear-gradient(115deg,#f5f1e7,#fbfaf6_65%)]">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.awarenessEyebrow} title={siteContent.copy.awarenessTitle} description={siteContent.copy.awarenessDescription} centered />
        <div ref={carouselRef} onScroll={updateActiveCard} className="awareness-carousel -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-5">
          {siteContent.awareness.map((item, index) => {
            const Icon = icons[index]
            return (
              <motion.article data-awareness-card key={item.title} className="min-w-[72%] snap-start rounded-2xl border border-gold/15 bg-white/70 p-4 shadow-sm transition hover:border-gold/40 hover:bg-white md:min-w-0 md:p-5" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}>
                <div className="flex items-center justify-between">
                  <Icon size={21} className="h-6 w-6 text-gold-light" aria-hidden="true" />
                  <ArrowUpRight size={15} className="text-slate-600" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-3 text-base leading-snug text-ivory sm:mt-6 sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400 sm:mt-3 sm:text-xs sm:leading-5">{item.description}</p>
              </motion.article>
            )
          })}
        </div>
        <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
          {siteContent.awareness.map((item, index) => <span key={item.title} className={`awareness-dot ${activeCard === index ? 'awareness-dot-active' : ''}`} />)}
        </div>
      </div>
    </section>
  )
}
