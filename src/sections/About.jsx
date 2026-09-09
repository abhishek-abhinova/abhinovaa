import { Target, Eye, Compass } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const MVPS = [
  {
    icon: Target,
    title: 'Mission',
    text: 'To deliver practical, modern digital solutions that help startups, businesses and organizations establish a strong online presence and grow with confidence.',
  },
  {
    icon: Eye,
    title: 'Vision',
    text: 'To be a trusted digital partner for clients in India and around the world — known for quality, honesty and results that matter.',
  },
  {
    icon: Compass,
    title: 'Approach',
    text: 'Understand first. Design with purpose. Build with care. Support after launch. Simple, transparent and focused on your business goals.',
  },
]

const TILED = [
  { label: 'Startups', color: 'bg-royal-500/10 text-royal-600' },
  { label: 'SMEs', color: 'bg-accent-500/10 text-accent-600' },
  { label: 'Businesses', color: 'bg-emerald-500/10 text-emerald-600' },
  { label: 'Organizations', color: 'bg-violet-500/10 text-violet-600' },
  { label: 'International Clients', color: 'bg-sky-500/10 text-sky-600' },
]

export default function About() {
  return (
    <section id="about" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            tag="About Abhinova"
            title={
              <>
                We Turn Ideas Into <span className="text-gradient">Digital Reality</span>
              </>
            }
            description="Abhinova provides technology and digital solutions for startups, SMEs, businesses, organizations and international clients. From your first website to AI and automation, we build the digital foundation your growth depends on."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {MVPS.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08} className="h-full">
                <div className="group h-full rounded-3xl border border-navy-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-card">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-royal-500/10 text-royal-500 transition group-hover:bg-royal-500 group-hover:text-white">
                    <m.icon className="h-4 w-4" size={18} />
                  </span>
                  <h3 className="font-display text-sm font-bold text-navy-900">{m.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-navy-600">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-6">
            <div className="flex flex-wrap gap-2">
              {TILED.map((t) => (
                <span key={t.label} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${t.color}`}>
                  {t.label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative order-first lg:order-last">
          <div className="relative">
            <div
              className="absolute -inset-x-8 -inset-y-8 rounded-[3rem] bg-gradient-to-tr from-royal-500/10 via-transparent to-accent-500/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-navy-100 bg-gradient-to-br from-white to-navy-50 p-6 shadow-card sm:p-8">
              <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
              <div className="relative" >
                <div className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
                  <div className="flex items-center gap-1.5 border-b border-navy-100 bg-navy-50 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 h-2 w-24 rounded-full bg-navy-100" />
                  </div>
                  <div className="h-52 overflow-hidden sm:h-64">
                    <img
                      src="/abhinova.png"
                      alt="Abhinova website preview"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/placeholders/project.svg'
                      }}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="absolute -right-3 -top-6 w-28 rotate-3 animate-float rounded-xl border border-navy-100 bg-white p-1.5 shadow-card sm:-right-5 sm:w-36">
                  <img
                    src="/jairozon.png"
                    alt="Jairozon website preview"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = '/placeholders/project.svg'
                    }}
                    className="h-16 w-full rounded-lg object-cover object-top sm:h-20"
                  />
                </div>

                <div
                  className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-navy-100 bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:left-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-accent-500 shadow-glow">
                    <Target className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold leading-none text-navy-900">
                      <span className="text-gradient">22+</span>
                    </p>
                    <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-navy-500">
                      Live Projects Delivered
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}