import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, MessageCircle, Mail, AlertCircle, Loader2 } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { SERVICE_OPTIONS } from '../data/services'
import { SITE } from '../data/site'
import { whatsappLink } from '../utils/links'

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000+',
]

function Field({ label, id, error, children, required = true }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-800">
        {label} {required && <span className="text-accent-600">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (error) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:outline-none focus:ring-4 focus:ring-royal-500/15 ${
    error ? 'border-red-400 focus:border-red-500' : 'border-navy-100 focus:border-royal-500'
  }`

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    details: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    else if (form.name.trim().length < 2) e.name = 'Name is too short'
    if (!form.email.trim()) e.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email'
    if (!form.phone.trim()) e.phone = 'Please enter your phone number'
    else if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) e.phone = 'Please enter a valid phone number'
    if (!form.service) e.service = 'Please select a service'
    if (!form.budget) e.budget = 'Please select a budget range'
    if (!form.details.trim()) e.details = 'Please tell us a little about your project'
    else if (form.details.trim().length < 10) e.details = 'Please add a little more detail (min 10 characters)'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    // Frontend-only submission. Connect a backend/API here later.
    setTimeout(() => {
      setStatus('success')
    }, 1200)
  }

  const summary =
  `Hi Abhinova, I would like a FREE consultation.\n\n` +
  `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company || '-'}\n` +
  `Service: ${form.service}\nBudget: ${form.budget}\nProject: ${form.details}`

  return (
    <section id="contact" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            tag="Contact"
            title={
              <>
                Let's Build Something <span className="text-gradient">Amazing</span>
              </>
            }
            description="Tell us about your project and get a free consultation with a clear plan and quote — no obligation."
          />
          <div className="mt-8 space-y-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-emerald-500/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">WhatsApp</p>
                <p className="text-sm font-bold text-navy-900">{SITE.whatsappDisplay}</p>
              </div>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-royal-500/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-500/10 text-royal-600">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Email</p>
                <p className="text-sm font-bold break-all text-navy-900">{SITE.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500/10 text-accent-600">
                <Send className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">Response</p>
                <p className="text-sm font-bold text-navy-900">We reply within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-card sm:p-9">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15"
                  >
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy-900">Request Received!</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                    Thank you, {form.name.split(' ')[0]}. We've got your enquiry for {form.service}. Our team
                    will get back to you within 24 hours at {form.email}.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(summary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp Now
                    </a>
                    <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', company: '', service: '', budget: '', details: '' }) }} className="btn-secondary">
                      Send another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" id="contact-name" error={errors.name}>
                      <input id="contact-name" className={inputCls(errors.name)} placeholder="Your full name" value={form.name} onChange={set('name')} />
                    </Field>
                    <Field label="Email" id="contact-email" error={errors.email}>
                      <input id="contact-email" type="email" className={inputCls(errors.email)} placeholder="you@email.com" value={form.email} onChange={set('email')} />
                    </Field>
                    <Field label="Phone" id="contact-phone" error={errors.phone}>
                      <input id="contact-phone" type="tel" className={inputCls(errors.phone)} placeholder="+91 00000 00000" value={form.phone} onChange={set('phone')} />
                    </Field>
                    <Field label="Company" id="contact-company" required={false}>
                      <input id="contact-company" className={inputCls()} placeholder="Company / brand (optional)" value={form.company} onChange={set('company')} />
                    </Field>
                    <Field label="Service" id="contact-service" error={errors.service}>
                      <select id="contact-service" className={inputCls(errors.service)} value={form.service} onChange={set('service')}>
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Budget" id="contact-budget" error={errors.budget}>
                      <select id="contact-budget" className={inputCls(errors.budget)} value={form.budget} onChange={set('budget')}>
                        <option value="">Select budget range…</option>
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="mt-5">
                    <Field label="Project Details" id="contact-details" error={errors.details}>
                      <textarea
                        id="contact-details"
                        rows={4}
                        className={`${inputCls(errors.details)} resize-none`}
                        placeholder="Tell us about your project — goals, features, timeline…"
                        value={form.details}
                        onChange={set('details')}
                      />
                    </Field>
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary mt-7 w-full disabled:opacity-70"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Request Free Consultation
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}