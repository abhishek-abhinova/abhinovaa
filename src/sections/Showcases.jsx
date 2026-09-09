import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  TrendingUp,
  Users,
  DollarSign,
  CheckCircle2,
  Bot,
  Zap,
  Share2,
  Search,
  Globe,
  PenTool,
  Loader2,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { scrollToId } from '../utils/links'
import { usePrefersReducedMotion } from '../hooks/useHooks'

function MiniBar({ h, delay, className = 'bg-royal-500' }) {
  return (
    <motion.span
      initial={{ height: 0 }}
      whileInView={{ height: h }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className={`w-full rounded-t-md ${className}`}
      style={{ minHeight: h }}
    />
  )
}

function BrowserMock({ children, label = 'abhinova.com' }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg bg-white px-3 py-1 text-[11px] font-medium text-navy-500">
          <Globe className="h-3 w-3 text-emerald-500" />
          {label}
        </div>
      </div>
      <div className="relative bg-gradient-to-br from-navy-50 to-white p-5">{children}</div>
    </div>
  )
}

function SplitShell({ id, tag, title, description, visual, visualOrder = '', children, dark = false }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 lg:py-20 ${dark ? 'bg-navy-50/40' : ''}`}>
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className={visualOrder}>
            <SectionHeading align="left" tag={tag} title={title} description={description} />
            {children}
          </div>
          <Reveal delay={0.1}>{visual}</Reveal>
        </div>
      </div>
    </section>
  )
}

function SpinTag({ children }) {
  return <span className="inline-flex items-center rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">{children}</span>
}

/* ------------------------------------------------- Website */
function WebsiteShowcase() {
  return (
    <SplitShell
      id="showcase-website"
      tag="Websites"
      title={
        <>
          Websites That Turn Ideas Into <span className="text-gradient">Digital Experiences</span>
        </>
      }
      description="Modern, responsive websites built to impress your customers, rank on search and generate enquiries."
      visualOrder="lg:order-2"
      visual={
        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-royal-500/10 to-accent-500/10 blur-2xl" aria-hidden="true" />
          <BrowserMock label="your-brand.com">
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 rounded-lg bg-navy-900" />
              <div className="flex gap-2">
                <div className="h-3 w-12 rounded bg-navy-200" />
                <div className="h-3 w-12 rounded bg-navy-200" />
                <div className="h-6 w-16 rounded-md bg-royal-500" />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <div className="h-3 w-24 rounded bg-navy-300" />
                <div className="mt-2 h-3 w-32 rounded bg-navy-200" />
                <div className="mt-2 h-3 w-28 rounded bg-navy-200" />
                <div className="mt-4 h-7 w-24 rounded-md bg-gradient-to-r from-royal-500 to-accent-500" />
              </div>
              <div className="overflow-hidden rounded-xl bg-gradient-to-br from-royal-500 to-navy-900 p-4">
                <div className="mt-6 h-3 w-20 rounded bg-white/40" />
                <div className="mt-2 h-3 w-24 rounded bg-white/30" />
                <div className="mt-4 h-6 w-16 rounded bg-white/80" />
              </div>
            </div>
          </BrowserMock>
          <div className="absolute -right-4 -top-5 animate-float rounded-2xl glass px-4 py-3 shadow-card">
            <p className="text-xs font-semibold text-navy-700">Starting</p>
            <p className="font-display text-xl font-extrabold text-navy-900">₹7,999+</p>
          </div>
        </div>
      }
    >
      <div className="mt-7 flex flex-wrap gap-2">
        {['Responsive', 'SEO-ready', 'Lightning fast', 'Conversion focused'].map((t) => (
          <SpinTag key={t}>{t}</SpinTag>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-primary group">
          Build My Website
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

/* ------------------------------------------------- App */
const APP_SCREENS = [
  {
    title: 'Onboarding',
    body: 'Clean welcome screens that guide users into the app.',
    accent: '#3366ff',
    extra: <div className="mt-3 grid grid-cols-2 gap-2">{['A', 'B', 'C', 'D'].map((l) => <div key={l} className="flex h-9 items-center justify-center rounded-lg bg-royal-500/15 font-bold text-royal-500">{l}</div>)}</div>,
  },
  {
    title: 'Dashboard',
    body: 'Key metrics, orders and activity at a glance.',
    accent: '#ff9500',
    extra: (
      <div className="mt-3 space-y-2">
        <div className="h-2 w-full rounded bg-navy-200" />
        <div className="h-2 w-3/4 rounded bg-navy-200" />
        <div className="flex gap-1 pt-2">
          {[40, 65, 45, 80, 70, 95, 60].map((h, i) => (
            <div key={i} style={{ height: h }} className="w-full rounded bg-accent-500" />
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'AI Assistant',
    body: 'Built-in assistant answers, automates and helps.',
    accent: '#22b573',
    extra: (
      <div className="mt-3 space-y-2">
        <div className="w-3/4 rounded-lg bg-navy-100 px-2 py-1.5 text-[9px] text-navy-600">Hi! How can I help?</div>
        <div className="ml-auto w-3/4 rounded-lg bg-emerald-500/15 px-2 py-1.5 text-[9px] text-emerald-700">Book a demo</div>
        <div className="w-2/3 rounded-lg bg-navy-100 px-2 py-1.5 text-[9px] text-navy-600">Done ✅</div>
      </div>
    ),
  },
]

function PhoneScreens() {
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const t = setInterval(() => setIndex((i) => (i + 1) % APP_SCREENS.length), 3500)
    return () => clearInterval(t)
  }, [reduced])

  const screen = APP_SCREENS[index]

  return (
    <div className="relative mx-auto w-[230px] max-w-full">
      <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-royal-500/15 to-accent-500/15 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-[2rem] border-[6px] border-navy-900 bg-navy-900 p-2 shadow-card">
        <div className="rounded-[1.5rem] bg-white p-4 pt-3">
          <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-navy-900" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: reduced ? 0 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduced ? 0 : -24 }}
              transition={{ duration: 0.35 }}
              style={{ minHeight: 210 }}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-white" style={{ background: screen.accent }}>
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy-900">{screen.title}</p>
                  <p className="text-[9px] text-navy-400">abhinova app</p>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-snug text-navy-600">{screen.body}</p>
              {screen.extra}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="absolute -left-20 top-10 hidden animate-float rounded-2xl glass px-3.5 py-2.5 shadow-card sm:block">
        <p className="text-[11px] font-semibold text-navy-700">iOS + Android</p>
        <p className="text-sm font-extrabold text-navy-900">Native feel</p>
      </div>
      <div className="absolute -right-16 bottom-8 hidden animate-float-slow rounded-2xl glass px-3.5 py-2.5 shadow-card sm:block">
        <p className="text-[11px] font-semibold text-navy-700">Starting</p>
        <p className="text-sm font-extrabold text-accent-600">₹20,000+</p>
      </div>
    </div>
  )
}

function AppShowcase() {
  return (
    <SplitShell
      id="showcase-app"
      tag="Mobile Apps"
      title={
        <>
          Powerful Mobile Apps For <span className="text-gradient">Modern Businesses</span>
        </>
      }
      description="Native-feeling apps for iOS and Android that keep your users engaged and your business accessible."
      visualOrder="lg:order-1"
      dark
      visual={<PhoneScreens />}
    >
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-2">
        {[
          ['Engaging onboarding', 'Users love the first feel'],
          ['Real-time dashboards', 'Data that is always current'],
          ['Push & assistant', 'Always in touch with users'],
          ['Starting ₹20,000+', 'Affordable to build'],
        ].map(([a, b]) => (
          <div key={a} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-soft">
            <p className="text-sm font-bold text-navy-900">{a}</p>
            <p className="mt-1 text-xs text-navy-500">{b}</p>
          </div>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-orange group">
          Build My App
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

/* ------------------------------------------------- CRM */
function CrmShowcase() {
  const statCards = [
    { icon: Users, label: 'Leads', value: '248', color: 'text-royal-500 bg-royal-500/10', trend: '+12%' },
    { icon: Users, label: 'Customers', value: '132', color: 'text-emerald-500 bg-emerald-500/10', trend: '+8%' },
    { icon: DollarSign, label: 'Sales', value: '₹6.2L', color: 'text-accent-600 bg-accent-500/10', trend: '+15%' },
    { icon: TrendingUp, label: 'Revenue', value: '₹8.9L', color: 'text-violet-500 bg-violet-500/10', trend: '+21%' },
  ]
  return (
    <SplitShell
      id="showcase-crm"
      tag="CRM Solutions"
      title={
        <>
          Every Lead. Every Customer. <span className="text-gradient">One Place.</span>
        </>
      }
      description="A realistic CRM — leads, customers, tasks, sales and analytics without the spreadsheet chaos."
      visualOrder="lg:order-2"
      visual={
        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-royal-500/10 to-emerald-500/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-navy-900">CRM Overview</p>
                <p className="text-xs text-navy-400">Updated just now</p>
              </div>
              <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600">Live</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {statCards.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl border border-navy-100 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${c.color.split(' ')[1]}`}>
                      <c.icon className={`h-3.5 w-3.5 ${c.color.split(' ')[0]}`} size={14} />
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500">{c.trend}</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-extrabold text-navy-900">{c.value}</p>
                  <p className="text-xs text-navy-500">{c.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex items-end gap-2 rounded-xl bg-navy-50 p-4" style={{ height: 110 }}>
              {[45, 60, 38, 75, 52, 88, 96].map((h, i) => (
                <MiniBar key={i} h={`${h}%`} delay={0.3 + i * 0.07} className={i === 6 ? 'bg-accent-500' : 'bg-royal-500/70'} />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-navy-50 px-3.5 py-2 text-xs text-navy-600">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              3 follow-ups due today — automatically reminded
            </div>
          </div>
          <div className="absolute -right-4 -top-5 animate-float-slow rounded-2xl glass px-4 py-3 shadow-card">
            <p className="text-xs font-semibold text-navy-700">Starting</p>
            <p className="font-display text-xl font-extrabold text-navy-900">₹9,999+</p>
          </div>
        </div>
      }
    >
      <div className="mt-7 flex flex-wrap gap-2">
        {['Lead management', 'Sales pipeline', 'Task reminders', 'Analytics'].map((t) => (
          <SpinTag key={t}>{t}</SpinTag>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-primary group">
          Get A CRM Demo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

/* ------------------------------------------------- AI */
function AiShowcase() {
  const messages = [
    { from: 'user', text: 'Book a demo for next week' },
    { from: 'ai', text: "I've scheduled it. Anything else?" },
    { from: 'user', text: 'Send me the pricing sheet' },
    { from: 'ai', text: 'Sending it now — plus a few ideas for scale 🚀' },
  ]
  const steps = [
    { icon: Bot, label: 'AI Chatbots', sub: 'Answer customers 24/7' },
    { icon: Zap, label: 'AI Assistants', sub: 'Help your team work faster' },
    { icon: Bot, label: 'Support Automation', sub: 'Resolve common tickets' },
    { icon: Users, label: 'Lead Automation', sub: 'Capture & qualify leads' },
    { icon: Zap, label: 'Workflow Automation', sub: 'Remove manual work' },
  ]
  return (
    <SplitShell
      id="showcase-ai"
      tag="AI Solutions"
      title={
        <>
          Automate Work. <span className="text-gradient">Scale Smarter.</span>
        </>
      }
      description="Practical AI that quietly does the heavy lifting — answering, booking, following up and automating your workflows."
      visualOrder="lg:order-1"
      dark
      visual={
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-royal-500/15 to-violet-500/15 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-[380px] rounded-3xl bg-navy-900/95 p-5 shadow-card ring-1 ring-white/10 backdrop-blur">
            <div className="flex items-center gap-3">
              <motion.span
                animate={{ boxShadow: ['0 0 0 0 rgba(255,149,0,0.4)', '0 0 0 12px rgba(255,149,0,0)'] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-500 to-accent-500"
              >
                <Bot className="h-5 w-5 text-white" />
              </motion.span>
              <div>
                <p className="text-sm font-bold text-white">Nova AI Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online
                </p>
              </div>
            </div>
            <div className="mt-4 min-h-[190px] space-y-2.5">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs leading-snug ${
                    m.from === 'user'
                      ? 'ml-auto bg-royal-500 text-white'
                      : 'bg-white/10 text-navy-100'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs text-navy-300 ring-1 ring-white/10">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-royal-400" />
              Thinking… type a question
            </div>
          </div>
        </div>
      }
    >
      <div className="mt-7 space-y-2.5">
        {steps.map((s) => (
          <Reveal key={s.label}>
            <div className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white p-3.5 shadow-soft transition hover:border-royal-500/30">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-royal-500/10 text-royal-500">
                <s.icon className="h-4 w-4" size={18} />
              </span>
              <div>
                <p className="text-sm font-bold text-navy-900">{s.label}</p>
                <p className="text-xs text-navy-500">{s.sub}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-primary group">
          Automate With AI
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

/* ------------------------------------------------- Marketing */
function MarketingShowcase() {
  const metrics = [
    { icon: TrendingUp, label: 'Traffic', value: '38.4k', color: 'text-royal-500 bg-royal-500/10' },
    { icon: Users, label: 'Leads', value: '1,240', color: 'text-emerald-500 bg-emerald-500/10' },
    { icon: Search, label: 'SEO', value: '#1–5', color: 'text-violet-500 bg-violet-500/10' },
    { icon: Share2, label: 'Social', value: '86k', color: 'text-accent-600 bg-accent-500/10' },
  ]
  return (
    <SplitShell
      id="showcase-marketing"
      tag="Digital Marketing"
      title={
        <>
          Visibility, Leads & <span className="text-gradient">Growth</span>
        </>
      }
      description="Search, social and smart campaigns that put your brand in front of the right people — with honest, transparent reporting."
      visualOrder="lg:order-2"
      visual={
        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-accent-500/10 to-royal-500/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-navy-900">Campaign Health</p>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600">On track</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl border border-navy-100 p-3"
                >
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${m.color.split(' ')[1]}`}>
                    <m.icon className={`h-3.5 w-3.5 ${m.color.split(' ')[0]}`} size={14} />
                  </span>
                  <p className="mt-2 font-display text-lg font-extrabold text-navy-900">{m.value}</p>
                  <p className="text-xs text-navy-500">{m.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-navy-50 p-4">
              <div className="flex justify-between text-xs font-bold text-navy-700">
                <span>Campaigns</span>
                <span className="text-navy-400">conversions 15%</span>
              </div>
              <div className="mt-2.5 space-y-2">
                {[
                  ['Search ads', 78],
                  ['Social ads', 64],
                  ['Email', 52],
                ].map(([label, v], i) => (
                  <div key={label}>
                    <div className="flex justify-between text-[11px] text-navy-500">
                      <span>{label}</span>
                      <span>{v}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-navy-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${v}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                        className="h-1.5 rounded-full bg-gradient-to-r from-royal-500 to-accent-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-navy-500">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Transparent reporting — no inflated promises
            </div>
          </div>
        </div>
      }
    >
      <div className="mt-7 flex flex-wrap gap-2">
        {['Search', 'Social', 'SEO', 'Email', 'Reporting'].map((t) => (
          <SpinTag key={t}>{t}</SpinTag>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-orange group">
          Grow My Reach
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

/* ------------------------------------------------- Branding */
function BrandingShowcase() {
  return (
    <SplitShell
      id="showcase-branding"
      tag="Branding & Design"
      title={
        <>
          Build A Brand <span className="text-gradient">People Remember</span>
        </>
      }
      description="Logos, posters, social designs, business cards and complete identities that make your brand impossible to ignore."
      visualOrder="lg:order-1"
      dark
      visual={
        <div className="relative mx-auto max-w-[420px]">
          <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-accent-500/15 to-royal-500/15 blur-3xl" aria-hidden="true" />
          <div className="relative grid grid-cols-2 gap-3">
            <motion.div
              whileInView={{ rotate: 0, y: 0 }}
              initial={{ rotate: -4, y: -8 }}
              viewport={{ once: true }}
              className="col-span-2 flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 shadow-card"
            >
              <div className="text-center">
                <p className="font-display text-2xl font-extrabold text-white">AB</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-white/60">Identity</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex h-28 items-center justify-center rounded-2xl border-2 border-dashed border-royal-500/40 bg-royal-500/5"
            >
              <div className="text-center">
                <p className="font-display text-xl font-extrabold tracking-tight text-royal-500">AB</p>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-navy-400">Logo</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              className="flex h-28 flex-col justify-center rounded-2xl border border-navy-100 bg-white p-3 shadow-soft"
            >
              <span className="h-4 w-16 rounded-lg bg-gradient-to-r from-royal-500 to-accent-500" />
              <p className="mt-2 text-[10px] font-bold text-navy-900">Business Card</p>
              <p className="text-[9px] text-navy-400">logo • card • poster</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18 }}
              className="col-span-2 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-accent-500 to-orange-600 p-4 shadow-glow"
            >
              <PenTool className="h-8 w-8 shrink-0 text-white/90" />
              <div>
                <p className="text-sm font-extrabold text-white">Social Media Kit</p>
                <p className="text-xs text-white/80">Posters • posts • campaigns</p>
              </div>
            </motion.div>
          </div>
        </div>
      }
    >
      <div className="mt-7 grid grid-cols-2 gap-3">
        {['Logo & identity', 'Posters & print', 'Social media designs', 'Business cards', 'Brand guidelines', 'Typography & color'].map((t) => (
          <div key={t} className="flex items-center gap-2 rounded-xl border border-navy-100 bg-white px-3.5 py-2.5 text-[13px] font-medium text-navy-700 shadow-soft">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-500" />
            {t}
          </div>
        ))}
      </div>
      <div className="mt-7">
        <button onClick={() => scrollToId('contact')} className="btn-primary group">
          Build My Brand
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </SplitShell>
  )
}

export default function Showcases() {
  return (
    <>
      <section id="showcases-home" className="scroll-mt-20 bg-white pt-4">
        <div className="container-x">
          <SectionHeading
            tag="Product Showcases"
            title={
              <>
                See How We <span className="text-gradient">Build Digital</span>
              </>
            }
            description="Real patterns from our services — websites, apps, CRM, AI, marketing and branding."
          />
        </div>
      </section>
      <WebsiteShowcase />
      <AppShowcase />
      <CrmShowcase />
      <AiShowcase />
      <MarketingShowcase />
      <BrandingShowcase />
    </>
  )
}