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
        <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {siteContent.practiceAreas.map((area, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={area.title} className="glass-card group flex flex-col rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-gold/40 lg:p-6" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .07 }}>
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-gold/25 bg-gold/5 text-gold-light transition group-hover:bg-gold/10 lg:h-12 lg:w-12"><Icon className="lg:h-[22px] lg:w-[22px]" size={19} strokeWidth={1.6} aria-hidden="true" /></span>
                  <span className="font-display text-xs text-slate-600 lg:text-sm">0{index + 1}</span>
                </div>
                <h3 className="font-display mt-3 text-base text-ivory lg:mt-6 lg:text-xl">{area.title}</h3>
                <p className="line-clamp-3 mt-2 min-h-[3.75rem] text-[13px] leading-5 text-slate-400 lg:mt-3 lg:min-h-[3.5rem] lg:text-sm lg:leading-6">{area.description}</p>
                <a className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-gold-light lg:mt-5 lg:gap-2 lg:pt-0" href="#contact">{siteContent.copy.discussArea} <ArrowUpRight size={14} aria-hidden="true" /></a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
