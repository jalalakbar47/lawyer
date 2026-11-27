import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, BookOpen, HandHeart, Scale, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

const icons = [BookOpen, Scale, BadgeCheck, ShieldCheck, HandHeart]

export function Awareness() {
  return (
    <section className="section-pad border-y border-gold/10 bg-[linear-gradient(115deg,#101d32,#0b1426_65%)]">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.awarenessEyebrow} title={siteContent.copy.awarenessTitle} description={siteContent.copy.awarenessDescription} centered />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {siteContent.awareness.map((item, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={item.title} className="rounded-2xl border border-gold/15 bg-white/[.025] p-5 transition hover:border-gold/40 hover:bg-white/[.045]" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}>
                <div className="flex items-center justify-between">
                  <Icon size={21} className="text-gold-light" aria-hidden="true" />
                  <ArrowUpRight size={15} className="text-slate-600" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-6 text-lg leading-snug text-ivory">{item.title}</h3>
                <p className="mt-3 text-xs leading-5 text-slate-400">{item.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
