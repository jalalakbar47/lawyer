import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Clock3 } from 'lucide-react'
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
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.visitOffice}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.address}</p></div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-sm font-semibold text-ivory">{siteContent.copy.callUs}</h3>
                  <div className="mt-2 space-y-2">
                    {siteContent.phones.map((phone) => <a key={phone.href} className="block text-sm text-slate-400 transition hover:text-gold-light" href={phone.href}>{phone.display}</a>)}
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <div className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-gold-light" size={20} aria-hidden="true" />
                <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.email}</h3><a className="mt-2 block break-all text-sm text-slate-400 transition hover:text-gold-light" href={`mailto:${siteContent.email}`}>{siteContent.email}</a></div>
              </div>
            </div>
            <div className="glass-card flex gap-4 rounded-2xl p-6">
              <Clock3 className="mt-1 shrink-0 text-gold-light" size={20} aria-hidden="true" />
              <div><h3 className="text-sm font-semibold text-ivory">{siteContent.copy.consultationAvailability}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.copy.availabilityDescription}</p></div>
            </div>
          </div>
          <motion.div className="glass-card rounded-3xl p-6 sm:p-8" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-2xl text-ivory">{siteContent.copy.sendEnquiry}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{siteContent.copy.enquiryDescription}</p>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-slate-300">{siteContent.copy.name}
                  <input required name="name" autoComplete="name" className="mt-2 min-h-12 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-sm text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none" placeholder={siteContent.copy.fullName} />
                </label>
                <label className="block text-xs font-medium text-slate-300">{siteContent.copy.phoneNumber}
                  <input required type="tel" name="phone" autoComplete="tel" className="mt-2 min-h-12 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-sm text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none" placeholder={siteContent.copy.contactNumber} />
                </label>
              </div>
              <label className="block text-xs font-medium text-slate-300">{siteContent.copy.caseType}
                <select required name="caseType" defaultValue="" className="mt-2 min-h-12 w-full rounded-xl border border-slate-900/10 bg-white px-4 text-sm text-ivory focus:border-gold/60 focus:outline-none">
                  <option value="" disabled>{siteContent.copy.selectArea}</option>
                  {siteContent.practiceAreas.map((area) => <option key={area.title} value={area.title}>{area.title}</option>)}
                  <option value="Company registration">Company registration</option>
                  <option value="Tax / corporate consultancy">Tax / corporate consultancy</option>
                  <option value="Other">{siteContent.copy.otherCaseType}</option>
                </select>
              </label>
              <label className="block text-xs font-medium text-slate-300">{siteContent.copy.messageLabel}
                <textarea required name="message" rows={4} className="mt-2 w-full resize-y rounded-xl border border-slate-900/10 bg-white px-4 py-3 text-sm text-ivory placeholder:text-slate-600 focus:border-gold/60 focus:outline-none" placeholder={siteContent.copy.messagePlaceholder} />
              </label>
              <p className="text-[11px] leading-5 text-slate-500">{siteContent.copy.privacyNote}</p>
              <button type="submit" className="gold-gradient flex min-h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-[#211a09] transition hover:brightness-105">
                {submitted ? <><FaWhatsapp size={17} aria-hidden="true" /> {siteContent.copy.openWhatsAppAgain}</> : <><Send size={16} aria-hidden="true" /> {siteContent.copy.sendWhatsApp}</>}
              </button>
            </form>
          </motion.div>
        </div>
        <div className="mt-8 overflow-hidden rounded-2xl border border-gold/20">
          <iframe
            title={siteContent.copy.mapTitle}
            src="https://maps.google.com/maps?q=Khar%2C%20District%20Bajaur%2C%20Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="300"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-frame block"
          />
        </div>
      </div>
    </section>
  )
}
