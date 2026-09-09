import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Bot, TrendingUp, Database, IndianRupee } from 'lucide-react'
import { HERO_TECH } from '../data/site'
import { scrollToId } from '../utils/links'
import { useMousePosition, usePrefersReducedMotion } from '../hooks/useHooks'

const SceneCanvas = lazy(() => import('../three/SceneCanvas'))

function FloatingChips() {
  const mouse = useMousePosition()
  const reduced = usePrefersReducedMotion()
  const chips = [
    { label: 'AI Chatbot Online', icon: Bot, iconCls: 'text-royal-500', className: 'left-[-6%] top-[12%]', px: -20, py: -10 },
    { label: 'Leads +23%', icon: TrendingUp, iconCls: 'text-emerald-500', className: 'right-[2%] top-[6%]', px: 16, py: -6 },
    { label: 'CRM Synced', icon: Database, iconCls: 'text-navy-500', className: 'left-[4%] bottom-[16%]', px: -12, py: 10 },
    { label: '₹7,999+ Websites', icon: IndianRupee, iconCls: 'text-accent-500', className: 'right-[6%] bottom-[8%]', px: 20, py: 12 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {chips.map((chip, i) => (
        <div
          key={chip.label}
          className={`absolute ${chip.className} z-10 ${reduced ? '' : 'animate-float'}`}
          style={{
            animationDelay: `${i * 0.8}s`,
            transform: `translate(${mouse.x * chip.px}px, ${mouse.y * chip.py}px)`,
            transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold text-navy-800 shadow-card">
            <chip.icon className={`h-3.5 w-3.5 ${chip.iconCls}`} aria-hidden="true" />
            {chip.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-10 lg:pt-36 lg:pb-16">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-royal-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-[-120px] h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-royal-500/5 to-transparent" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-tag"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Digital Solutions Agency
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="display-hero mt-5 font-display text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl xl:text-[4.5rem]"
          >
            Your Vision.
            <br />
            Our <span className="text-gradient">Technology</span>.
            <br />
            Your <span className="text-gradient">Growth</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-600 sm:text-lg"
          >
            We design, develop and deliver modern digital solutions that help businesses build their
            brand, connect with customers and grow online.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button onClick={() => scrollToId('contact')} className="btn-primary group">
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollToId('projects')} className="btn-secondary group">
              <Play className="h-4 w-4 text-royal-500 transition-transform group-hover:scale-110" />
              View Our Work
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-navy-400"
          >
            Websites • Apps • AI • CRM • E-Commerce • Branding • Marketing
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: reduced ? 1 : 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto h-[340px] w-full max-w-[420px] lg:h-[560px] lg:max-w-[640px]"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(51,102,255,0.16),transparent_70%)] blur-md lg:h-[520px] lg:w-[520px]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 animate-[spin_50s_linear_infinite] rounded-full border border-dashed border-royal-500/20 lg:h-[500px] lg:w-[500px]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 animate-[spin_32s_linear_infinite_reverse] rounded-full border border-royal-500/15 lg:h-[340px] lg:w-[340px]"
          >
            <span className="absolute -top-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-500 shadow-glow" />
          </div>
          <div
            aria-hidden="true"
            className="absolute right-[4%] top-[10%] h-2.5 w-2.5 animate-float rounded-full bg-royal-400 shadow-glow lg:right-[8%]"
            style={{ animationDelay: '1.2s' }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[14%] left-[6%] h-2 w-2 animate-float rounded-full bg-accent-400 shadow-glow lg:left-[10%]"
            style={{ animationDelay: '2s' }}
          />
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-royal-500/10 via-transparent to-accent-500/10 blur-lg" aria-hidden="true" />
          <Suspense fallback={null}>
            <SceneCanvas type="hero" className="h-full w-full" />
          </Suspense>
          <FloatingChips />
        </motion.div>
      </div>

      <div className="container-x mt-6 border-t border-navy-100 pt-5 lg:mt-8" aria-hidden="true">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-400">
          {HERO_TECH.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}