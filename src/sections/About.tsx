import { motion } from 'framer-motion'
import { Award, BookOpen, Check, GraduationCap, Landmark } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

export function About() {
  return (
    <section id="about" className="section-pad scroll-mt-24">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.aboutEyebrow} title={siteContent.copy.aboutTitle} description={siteContent.mission} />
        <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr] lg:gap-10">
          <motion.div className="glass-card rounded-2xl p-5 sm:rounded-3xl sm:p-9" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/5 text-gold-light lg:mb-6 lg:h-12 lg:w-12"><Landmark size={22} aria-hidden="true" /></div>
            <h3 className="font-display text-lg text-ivory sm:text-2xl">{siteContent.copy.aboutLead}</h3>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-slate-400 sm:mt-4 sm:text-sm sm:leading-7">{siteContent.bio}</p>
            <blockquote className="font-display mt-5 border-l-2 border-gold pl-4 text-xl italic leading-relaxed text-gold-light sm:mt-7 sm:pl-5">“{siteContent.valuesStatement}”</blockquote>
            <p className="mt-4 text-xs leading-6 text-slate-500">{siteContent.clientPromise}</p>
          </motion.div>
          <div className="flex flex-col gap-4">
            <motion.div className="glass-card rounded-2xl p-4 sm:p-6" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex gap-3 lg:gap-4">
                <GraduationCap className="mt-1 h-9 w-9 shrink-0 text-gold-light lg:h-[22px] lg:w-[22px]" size={22} aria-hidden="true" />
                <div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-gold-light">{siteContent.copy.education}</p><p className="mt-1 text-sm leading-relaxed text-ivory sm:mt-2 sm:leading-6">{siteContent.qualification}</p></div>
              </div>
            </motion.div>
            <motion.div className="glass-card rounded-2xl p-4 sm:p-6" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .1 }}>
              <div className="flex gap-3 lg:gap-4">
                <Award className="mt-1 h-9 w-9 shrink-0 text-gold-light lg:h-[22px] lg:w-[22px]" size={22} aria-hidden="true" />
                <div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-gold-light">{siteContent.copy.membership}</p><p className="mt-1 text-sm leading-relaxed text-ivory sm:mt-2 sm:leading-6">{siteContent.membership}</p></div>
              </div>
            </motion.div>
            <motion.div className="glass-card rounded-2xl p-4 sm:p-6" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .2 }}>
              <div className="flex gap-3 lg:gap-4">
                <BookOpen className="mt-1 h-9 w-9 shrink-0 text-gold-light lg:h-[22px] lg:w-[22px]" size={22} aria-hidden="true" />
                <div className="w-full">
                  <p className="text-[10px] font-bold uppercase tracking-[.17em] text-gold-light">{siteContent.copy.values}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {siteContent.values.map((value) => <span key={value} className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 px-3 py-1.5 text-xs text-slate-300"><Check size={12} className="text-gold-light" aria-hidden="true" />{value}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
