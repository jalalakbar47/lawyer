import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Clock3, ArrowUpRight } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = [
      siteContent.whatsappMessage,
      '',
      `${siteContent.copy.formNameField}: ${String(form.get('name') ?? '').trim()}`,
      `${siteContent.copy.formPhoneField}: ${String(form.get('phone') ?? '').trim()}`,
      `${siteContent.copy.formCaseField}: ${String(form.get('caseType') ?? '').trim()}`,
      `${siteContent.copy.formMessageField}: ${String(form.get('message') ?? '').trim()}`,
    ].join('\n')
    setSubmitted(true)
    window.open(`${siteContent.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section-pad scroll-mt-24 border-t border-slate-900/5 bg-[#f1efe8]">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.contactEyebrow} title={siteContent.copy.contactTitle} description={siteContent.copy.contactDescription} />
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-col lg:gap-4">
            <div className="glass-card col-span-2 rounded-2xl p-4 lg:p-6">
              <div className="flex gap-3 lg:gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.visitOffice}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.address}</p></div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-4 lg:p-6">
              <div className="flex gap-2 lg:gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-sm font-semibold text-ivory">{siteContent.copy.callUs}</h3>
                  <div className="mt-2 space-y-2">
                    {siteContent.phones.map((phone) => <a key={phone.href} className="block text-sm text-slate-400 transition hover:text-gold-light" href={phone.href}>{phone.display}</a>)}
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-4 lg:p-6">
              <div className="flex gap-2 lg:gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.email}</h3><a className="mt-2 block break-all text-sm text-slate-400 transition hover:text-gold-light" href={`mailto:${siteContent.email}`}>{siteContent.email}</a></div>
              </div>
            </div>
            <div className="glass-card col-span-2 flex gap-3 rounded-2xl p-4 lg:gap-4 lg:p-6">
              <Clock3 className="mt-1 h-5 w-5 shrink-0 text-gold-light" size={20} aria-hidden="true" />
              <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.consultationAvailability}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.copy.availabilityDescription}</p></div>
            </div>
          </div>
          <motion.div className="glass-card rounded-2xl p-5 lg:rounded-3xl lg:p-8" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-xl text-ivory lg:text-2xl">{siteContent.copy.sendEnquiry}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.copy.enquiryDescription}</p>
            <form className="mt-5 space-y-4 lg:mt-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-300 lg:text-xs">{siteContent.copy.name}
                  <input required name="name" autoComplete="name" className="mt-1.5 h-11 min-h-0 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-base text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none lg:mt-2 lg:min-h-12 lg:text-sm" placeholder={siteContent.copy.fullName} />
                </label>
                <label className="block text-sm font-medium text-slate-300 lg:text-xs">{siteContent.copy.phoneNumber}
                  <input required type="tel" name="phone" autoComplete="tel" className="mt-1.5 h-11 min-h-0 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-base text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none lg:mt-2 lg:min-h-12 lg:text-sm" placeholder={siteContent.copy.contactNumber} />
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-300 lg:text-xs">{siteContent.copy.caseType}
                <select required name="caseType" defaultValue="" className="mt-1.5 h-11 min-h-0 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-base text-ivory focus:border-gold/60 focus:outline-none lg:mt-2 lg:min-h-12 lg:text-sm">
                  <option value="" disabled>{siteContent.copy.selectArea}</option>
                  {siteContent.practiceAreas.map((area) => <option key={area.title} value={area.title}>{area.title}</option>)}
                  <option value="Company registration">Company registration</option>
                  <option value="Tax / corporate consultancy">Tax / corporate consultancy</option>
                  <option value="Other">{siteContent.copy.otherCaseType}</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-300 lg:text-xs">{siteContent.copy.messageLabel}
                <textarea required name="message" rows={4} className="mt-1.5 w-full resize-y rounded-xl border border-slate-900/10 bg-white px-4 py-3 text-base text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none lg:mt-2 lg:text-sm" placeholder={siteContent.copy.messagePlaceholder} />
              </label>
              <p className="text-[11px] leading-5 text-slate-500">{siteContent.copy.privacyNote}</p>
              <button type="submit" className="gold-gradient flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-[#211a09] transition hover:brightness-105">
                {submitted ? <><FaWhatsapp size={17} aria-hidden="true" /> {siteContent.copy.openWhatsAppAgain}</> : <><Send size={16} aria-hidden="true" /> {siteContent.copy.sendWhatsApp}</>}
              </button>
            </form>
          </motion.div>
        </div>
        <div className="relative mt-8 h-56 overflow-hidden rounded-2xl border border-gold/20 lg:h-80">
          <a href="https://maps.google.com/?q=Khar%2C%20District%20Bajaur%2C%20Pakistan" target="_blank" rel="noreferrer" className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ivory shadow-md">
            Open in Maps <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <iframe
            title={siteContent.copy.mapTitle}
            src="https://maps.google.com/maps?q=Khar%2C%20District%20Bajaur%2C%20Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="300"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-frame block h-full w-full"
          />
        </div>
      </div>
    </section>
  )
}
