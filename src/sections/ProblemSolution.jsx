import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Globe2,
  Clock,
  RefreshCw,
  Users,
  Palette,
  Filter,
  EyeOff,
  Monitor,
  Smartphone,
  Database,
  Bot,
  ShoppingCart,
  Search,
  Megaphone,
  Zap,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'

const ICON_MAP = {
  globe: Globe2,
  clock: Clock,
  refresh: RefreshCw,
  users: Users,
  palette: Palette,
  filter: Filter,
  eye: EyeOff,
  monitor: Monitor,
  smartphone: Smartphone,
  database: Database,
  bot: Bot,
  cart: ShoppingCart,
  search: Search,
  megaphone: Megaphone,
}

const PROBLEMS = [
  { title: 'No professional website', icon: 'globe' },
  { title: 'Outdated website', icon: 'clock' },
  { title: 'Manual workflows', icon: 'refresh' },
  { title: 'Poor customer management', icon: 'users' },
  { title: 'Weak branding', icon: 'palette' },
  { title: 'Difficult lead management', icon: 'filter' },
  { title: 'Low digital visibility', icon: 'eye' },
]

const SOLUTIONS = [
  { title: 'Website', icon: 'monitor' },
  { title: 'Mobile App', icon: 'smartphone' },
  { title: 'CRM', icon: 'database' },
  { title: 'AI Automation', icon: 'bot' },
  { title: 'E-Commerce', icon: 'cart' },
  { title: 'Branding', icon: 'palette' },
  { title: 'SEO', icon: 'search' },
  { title: 'Digital Marketing', icon: 'megaphone' },
]

export default function ProblemSolution() {
  const [active, setActive] = useState(0)

  return (
    <section id="problem" className="section scroll-mt-20 overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 grid-bg opacity-[0.07]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          light
          tag="From Problem To Solution"
          title={
            <>
              Businesses Struggle With <span className="text-gradient">Outdated Digital</span>
            </>
          }
          description="Most businesses lose customers because their digital presence is weak. ABHINOVA closes that gap — from problem to a solution that works."
        />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-red-400">The Challenges</p>
            <div className="space-y-2.5">
              {PROBLEMS.map((p, i) => {
                const Icon = ICON_MAP[p.icon]
                return (
                  <motion.button
                    key={p.title}
                    onClick={() => setActive(i)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                      active === i
                        ? 'border-red-400/40 bg-red-500/10 text-white'
                        : 'border-white/10 bg-white/5 text-navy-100/80 hover:border-white/20'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-red-400" size={18} />
                    {p.title}
                  </motion.button>
                )
              })}
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center" aria-hidden="true">
            <Zap className="h-10 w-10 text-accent-500" />
            <span className="mt-3 text-xs font-bold uppercase tracking-[0.24em] text-navy-200">Transform</span>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-emerald-400">The ABHINOVA Solutions</p>
            <div className="space-y-2.5">
              {SOLUTIONS.map((s, i) => {
                const Icon = ICON_MAP[s.icon]
                return (
                  <motion.button
                    key={s.title}
                    onClick={() => setActive(i % PROBLEMS.length)}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                      active === i % PROBLEMS.length
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-white'
                        : 'border-white/10 bg-white/5 text-navy-100/80 hover:border-white/20'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-emerald-400" size={18} />
                    {s.title}
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center text-sm text-navy-100"
          >
            <span className="font-bold text-red-400">{PROBLEMS[active].title}</span>
            <span className="mx-3 text-navy-400">→</span>
            <span className="font-bold text-emerald-400">{SOLUTIONS[active % SOLUTIONS.length].title}</span>
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  )
}