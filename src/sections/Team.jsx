import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { MapPin, Linkedin, Github, ArrowUpRight, BadgeCheck, Users, Sparkles, Star, Code2, Globe2 } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { FOUNDER, COFOUNDER, TEAM, TEAM_STATS } from '../data/team'

/* ─── 3-D tilt hook ─────────────────────────────────────────── */
function use3DTilt(intensity = 12) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 300, damping: 30 })

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return { ref, rotateX, rotateY, onMove, onLeave }
}

/* ─── Photo frame ───────────────────────────────────────────── */
function PhotoFrame({ person, size = 'md' }) {
  const dim = size === 'lg'
    ? 'h-36 w-36 sm:h-44 sm:w-44 md:h-52 md:w-52'
    : 'h-20 w-20 sm:h-24 sm:w-24'
  return (
    <div className="relative inline-block shrink-0 rounded-3xl bg-gradient-to-br from-royal-500 via-accent-400 to-royal-600 p-[3px] shadow-glow">
      <div className={`relative overflow-hidden rounded-[21px] bg-navy-100 ${dim}`}>
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.name}
            loading="lazy"
            decoding="async"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/placeholders/avatar.svg' }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-royal-500 to-accent-500 font-display font-extrabold text-white ${size === 'lg' ? 'text-5xl' : 'text-2xl'}`}>
            {person.initials}
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Skill chips ───────────────────────────────────────────── */
function SkillChips({ skills, limit }) {
  const list = limit ? skills.slice(0, limit) : skills
  return (
    <div className="flex flex-wrap gap-1.5">
      {list.map((s) => (
        <span key={s} className="rounded-lg bg-navy-50 px-2.5 py-1 text-[10px] font-semibold text-navy-600 transition-colors hover:bg-royal-500/10 hover:text-royal-600">
          {s}
        </span>
      ))}
      {limit && skills.length > limit && (
        <span className="rounded-lg bg-royal-500/10 px-2.5 py-1 text-[10px] font-semibold text-royal-600">
          +{skills.length - limit}
        </span>
      )}
    </div>
  )
}

/* ─── Stat counter card ─────────────────────────────────────── */
function StatCard({ stat, index }) {
  const { ref, rotateX, rotateY, onMove, onLeave } = use3DTilt(8)
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white px-4 py-6 text-center shadow-soft transition-shadow duration-300 hover:shadow-card"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-royal-500/5 via-transparent to-accent-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div aria-hidden="true" className="absolute -top-8 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-royal-500/15 blur-2xl" />
      <p style={{ transform: 'translateZ(16px)' }} className="font-display text-3xl font-extrabold text-transparent sm:text-4xl bg-gradient-to-r from-royal-500 to-accent-500 bg-clip-text">
        {stat.value}
      </p>
      <p style={{ transform: 'translateZ(10px)' }} className="mt-1.5 text-xs font-bold uppercase tracking-widest text-navy-500">
        {stat.label}
      </p>
    </motion.div>
  )
}

/* ─── Founder card ──────────────────────────────────────────── */
function FounderCard() {
  const { ref, rotateX, rotateY, onMove, onLeave } = use3DTilt(6)
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-4xl border border-navy-100 bg-gradient-to-br from-navy-50/80 via-white to-royal-500/5 shadow-card"
    >
      {/* bg glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-royal-500/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none -bottom-28 -left-20 absolute h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
      {/* shimmer top bar */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal-500 via-accent-500 to-royal-500 bg-[length:200%_100%] animate-shimmer" />

      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-12 xl:p-12">
        {/* photo col */}
        <div style={{ transform: 'translateZ(40px)' }} className="flex flex-col items-center gap-5 lg:items-start">
          <div className="relative">
            <PhotoFrame person={FOUNDER} size="lg" />
            <span className="absolute -left-3 -top-3 rounded-full bg-accent-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-900 shadow-soft ring-2 ring-white">
              CEO
            </span>
            <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-soft ring-2 ring-white">
              <BadgeCheck className="h-5 w-5" />
            </span>
          </div>
          {/* social links */}
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {FOUNDER.links.linkedin && (
              <a href={FOUNDER.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-glow">
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {FOUNDER.links.github && (
              <a href={FOUNDER.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-900 hover:bg-navy-900 hover:text-white">
                <Github className="h-4 w-4" />
              </a>
            )}
            {FOUNDER.links.portfolio && (
              <a href={FOUNDER.links.portfolio} target="_blank" rel="noopener noreferrer"
                className="group/btn inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-royal-500 to-accent-500 px-4 text-xs font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow">
                Portfolio
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>

        {/* info col */}
        <div style={{ transform: 'translateZ(24px)' }}>
          <span className="section-tag mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            Founder Spotlight
          </span>
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl lg:text-4xl">
            {FOUNDER.name}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-semibold text-royal-600">
            <span>{FOUNDER.role}</span>
            {FOUNDER.location && (
              <span className="inline-flex items-center gap-1.5 text-navy-500">
                <MapPin className="h-3.5 w-3.5" />
                {FOUNDER.location}
              </span>
            )}
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-600 sm:text-base">{FOUNDER.bio}</p>
          <div className="mt-5">
            <SkillChips skills={FOUNDER.skills} />
          </div>
          {/* timeline */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FOUNDER.timeline.map((item) => (
              <div key={item.year}
                className="group/t relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-soft">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-royal-500 to-accent-500 transition-transform duration-300 group-hover/t:scale-x-100" />
                <p className="font-display text-lg font-extrabold text-royal-500">{item.year}</p>
                <p className="mt-0.5 text-xs leading-snug text-navy-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Co-founder card ───────────────────────────────────────── */
function CoFounderCard() {
  const { ref, rotateX, rotateY, onMove, onLeave } = use3DTilt(6)
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: 0.05 }}
      className="group relative overflow-hidden rounded-4xl border border-navy-100 bg-navy-50/60 shadow-soft"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-royal-500/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
        <div style={{ transform: 'translateZ(32px)' }} className="flex justify-center sm:justify-start">
          <div className="relative">
            <PhotoFrame person={COFOUNDER} size="lg" />
            <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-royal-500 text-white shadow-soft ring-2 ring-white">
              <Globe2 className="h-5 w-5" />
            </span>
          </div>
        </div>
        <div style={{ transform: 'translateZ(20px)' }} className="min-w-0 flex-1">
          <span className="section-tag mb-3">
            <Users className="h-3.5 w-3.5" />
            Co-Founder
          </span>
          <h3 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">{COFOUNDER.name}</h3>
          <p className="mt-1 text-sm font-semibold text-royal-600">{COFOUNDER.role}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-600">{COFOUNDER.bio}</p>
          <div className="mt-4">
            <SkillChips skills={COFOUNDER.skills} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Team member card ──────────────────────────────────────── */
function MemberCard({ member, index }) {
  const { ref, rotateX, rotateY, onMove, onLeave } = use3DTilt(10)
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-shadow duration-300 hover:shadow-card"
      >
        {/* top shimmer bar */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-royal-500 to-accent-500 transition-transform duration-500 group-hover:scale-x-100" />
        {/* bg glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-royal-500/6 blur-2xl transition-opacity duration-300 group-hover:bg-royal-500/12" />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {/* photo + name row */}
          <div style={{ transform: 'translateZ(28px)' }} className="flex items-start gap-4">
            <PhotoFrame person={member} />
            <div className="min-w-0 flex-1 pt-1">
              <h4 className="font-display text-base font-bold leading-tight text-navy-900 sm:text-lg">{member.name}</h4>
              <p className="mt-0.5 text-xs font-semibold text-royal-600 sm:text-sm">{member.role}</p>
              {member.location && (
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-navy-400">
                  <MapPin className="h-3 w-3" />
                  {member.location}
                </p>
              )}
            </div>
          </div>

          {/* bio */}
          <p style={{ transform: 'translateZ(14px)' }} className="mt-4 line-clamp-3 flex-1 text-[13px] leading-relaxed text-navy-600">
            {member.bio}
          </p>

          {/* skills */}
          <div style={{ transform: 'translateZ(18px)' }} className="mt-4">
            <SkillChips skills={member.skills} limit={4} />
          </div>
        </div>

        {/* hover overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-royal-500/4 via-transparent to-accent-500/4"
        />
      </motion.div>
    </motion.div>
  )
}

/* ─── CTA banner ────────────────────────────────────────────── */
function JoinBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="relative mt-12 overflow-hidden rounded-4xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 px-6 py-12 text-center shadow-card sm:px-10 sm:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-royal-500/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="relative flex flex-col items-center gap-4">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-500 to-accent-500 shadow-glow">
          <Sparkles className="h-7 w-7 text-white" />
        </span>
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">We're growing — join the team</h3>
        <p className="max-w-xl text-sm leading-relaxed text-navy-100/90">
          Abhinova is always looking for talented builders, designers, and engineers. Reach out through the contact section to start a conversation.
        </p>
        <a href="#contact"
          className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-royal-500 to-accent-500 px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow">
          Join Abhinova
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.div>
  )
}

/* ─── Main export ───────────────────────────────────────────── */
export default function Team() {
  return (
    <section id="team" className="section scroll-mt-20 bg-white">
      <div className="container-x">
        <SectionHeading
          tag="Team"
          title={<>Meet The People <span className="text-gradient">Behind Abhinova</span></>}
          description="Behind every successful project is a passionate team of developers, designers, engineers, and innovators dedicated to building world-class digital products."
        />

        {/* stats */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {TEAM_STATS.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>

        {/* founder */}
        <div className="mt-10">
          <FounderCard />
        </div>

        {/* co-founder */}
        {/* <div className="mt-6">
          <CoFounderCard />
        </div> */}

        {/* core team heading */}
        <div className="mt-14 text-center">
          <span className="section-tag mb-4">
            <Code2 className="h-3.5 w-3.5" />
            Core Team
          </span>
          <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            The builders behind every project
          </h3>
        </div>

        {/* team grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {TEAM.map((member, i) => <MemberCard key={member.id} member={member} index={i} />)}
        </div>

        {/* join CTA */}
        <JoinBanner />
      </div>
    </section>
  )
}
