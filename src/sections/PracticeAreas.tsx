import { motion } from 'framer-motion'
import { BriefcaseBusiness, Landmark, ReceiptText, Scale, Shield, UsersRound, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

const icons = [Landmark, Scale, Shield, UsersRound, ReceiptText, BriefcaseBusiness]

export function PracticeAreas() {
  return (
    <section id="practice" className="section-pad scroll-mt-24 border-y border-slate-900/5 bg-[#f1efe8]">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.practiceEyebrow} title={siteContent.copy.practiceTitle} description={siteContent.copy.practiceDescription} centered />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.practiceAreas.map((area, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={area.title} className="glass-card group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .07 }}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold/25 bg-gold/5 text-gold-light transition group-hover:bg-gold/10"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
                  <span className="font-display text-sm text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="font-display mt-6 text-xl text-ivory">{area.title}</h3>
                <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-slate-400">{area.description}</p>
                <a className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold-light" href="#contact">{siteContent.copy.discussArea} <ArrowUpRight size={14} aria-hidden="true" /></a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
