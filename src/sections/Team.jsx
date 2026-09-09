import { motion } from 'framer-motion'
import { MapPin, Linkedin, Github, ExternalLink, BadgeCheck, Users, Sparkles, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import TiltCard from '../components/ui/TiltCard'
import { FOUNDER, COFOUNDER, TEAM, TEAM_STATS } from '../data/team'

const PhotoFrame = ({ person, size = 'md', className = '' }) => {
  const sizeCls = size === 'lg' ? 'h-40 w-40 sm:h-52 sm:w-52' : 'h-20 w-20 sm:h-24 sm:w-24'
  return (
    <div
      className={`relative inline-block shrink-0 rounded-3xl bg-gradient-to-br from-royal-500 via-accent-400 to-royal-500 p-[3px] shadow-soft ${className}`}
    >
      <div className={`relative h-full w-full overflow-hidden rounded-[21px] bg-navy-100 ${sizeCls}`}>
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.name}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/placeholders/avatar.svg'
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-royal-500 to-accent-500 font-display font-extrabold text-white ${
              size === 'lg' ? 'text-5xl' : 'text-2xl'
            }`}
            aria-hidden="true"
          >
            {person.initials}
          </div>
        )}
      </div>
    </div>
  )
}

const SkillChips = ({ skills, limit }) => (
  <div className="flex flex-wrap gap-1.5">
    {(limit ? skills.slice(0, limit) : skills).map((s) => (
      <span
        key={s}
        className="rounded-md bg-navy-50 px-2 py-1 text-[10px] font-semibold text-navy-600 transition-colors duration-200 hover:bg-royal-500/10 hover:text-royal-600"
      >
        {s}
      </span>
    ))}
    {limit && skills.length > limit && (
      <span className="rounded-md bg-royal-500/10 px-2 py-1 text-[10px] font-semibold text-royal-600">
        +{skills.length - limit} more
      </span>
    )}
  </div>
)

const Deco = ({ className = '' }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden rounded-4xl ${className}`}>
    <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-royal-500/10 blur-3xl" />
    <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
  </div>
)

const FounderSocials = () => (
  <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
    {FOUNDER.links.linkedin && (
      <a
        href={FOUNDER.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-glow"
      >
        <Linkedin className="h-4 w-4" />
      </a>
    )}
    {FOUNDER.links.github && (
      <a
        href={FOUNDER.links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-700 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
      >
        <Github className="h-4 w-4" />
      </a>
    )}
    {FOUNDER.links.portfolio && (
      <a
        href={FOUNDER.links.portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-royal-500 to-accent-500 px-4 text-xs font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
      >
        Portfolio
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    )}
  </div>
)

export default function Team() {
  return (
    <section id="team" className="section scroll-mt-20 bg-white">
      <div className="container-x">
        <SectionHeading
          tag="Team"
          title={
            <>
              Meet The People <span className="text-gradient">Behind Abhinova</span>
            </>
          }
          description="Behind every successful project is a passionate team of developers, designers, engineers, and innovators dedicated to building world-class digital products."
        />

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {TEAM_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-navy-50/40 px-4 py-5 text-center transition-all duration-300 hover:border-royal-500/40 hover:bg-white hover:shadow-soft"
            >
              <div
                aria-hidden="true"
                className="absolute -top-10 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-royal-500/10 blur-2xl transition-opacity duration-300 group-hover:bg-royal-500/20"
              />
              <p className="font-display text-2xl font-extrabold text-transparent sm:text-3xl bg-gradient-to-r from-royal-600 to-accent-500 bg-clip-text">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltCard className="group relative rounded-4xl border border-navy-100 bg-gradient-to-br from-navy-50/70 via-white to-royal-500/5 shadow-card">
            <Deco />
            <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
              <div style={{ transform: 'translateZ(36px)' }} className="flex justify-center lg:justify-start">
                <div className="relative">
                  <PhotoFrame person={FOUNDER} size="lg" />
                  <span className="absolute -top-3 -left-3 rounded-full bg-accent-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-900 shadow-soft ring-2 ring-white">
                    CEO
                  </span>
                  <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-soft ring-2 ring-white">
                    <BadgeCheck className="h-5 w-5" aria-label="Available for projects" />
                  </span>
                </div>
              </div>

              <div style={{ transform: 'translateZ(24px)' }}>
                <span className="section-tag mb-3">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Founder Spotlight
                </span>
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                  {FOUNDER.name}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-royal-600">
                  <span>{FOUNDER.role}</span>
                  {FOUNDER.location && (
                    <span className="inline-flex items-center gap-1.5 text-navy-500">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {FOUNDER.location}
                    </span>
                  )}
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-600 sm:text-base">{FOUNDER.bio}</p>
                <div className="mt-5">
                  <SkillChips skills={FOUNDER.skills} />
                </div>
                <div className="mt-6">
                  <FounderSocials />
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {FOUNDER.timeline.map((item, i) => (
                    <div
                      key={item.year}
                      className="group/item relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-royal-500/40 hover:shadow-soft"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-royal-500 to-accent-500 transition-transform duration-300 group-hover/item:scale-x-100"
                      />
                      <p className="font-display text-lg font-extrabold text-royal-500">{item.year}</p>
                      <p className="mt-0.5 text-xs leading-snug text-navy-600">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          <TiltCard className="group relative mt-8 rounded-4xl border border-navy-100 bg-navy-50/50 shadow-soft">
            <Deco />
            <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
              <div style={{ transform: 'translateZ(32px)' }} className="flex justify-center sm:justify-start">
                <div className="relative">
                  <PhotoFrame person={COFOUNDER} size="lg" />
                  <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-royal-500 text-white shadow-soft ring-2 ring-white">
                    <BadgeCheck className="h-5 w-5" aria-label="Verified co-founder" />
                  </span>
                </div>
              </div>
              <div style={{ transform: 'translateZ(20px)' }} className="min-w-0 flex-1">
                <span className="section-tag mb-3">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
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
          </TiltCard>
        </motion.div>

        <div className="mt-14 text-center">
          <span className="section-tag mb-4">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Core Team
          </span>
          <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            The builders behind every project
          </h3>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
            >
              <TiltCard
                intensity={6}
                className="group relative h-full overflow-hidden rounded-3xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-royal-500 to-accent-500 transition-transform duration-500 group-hover:scale-x-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-royal-500/5 blur-2xl transition-opacity duration-300 group-hover:bg-royal-500/10"
                />
                <div style={{ transform: 'translateZ(28px)' }} className="relative flex justify-start">
                  <PhotoFrame person={member} className="group/photo" />
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-navy-900">{member.name}</h4>
                <p className="text-sm font-semibold text-royal-600">{member.role}</p>
                {member.location && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-navy-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {member.location}
                  </p>
                )}
                <p className="mt-3 line-clamp-3 flex-1 text-[13px] leading-relaxed text-navy-600">{member.bio}</p>
                <div className="mt-4">
                  <SkillChips skills={member.skills} limit={4} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 overflow-hidden rounded-4xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 px-6 py-12 text-center shadow-card"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-royal-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative flex flex-col items-center gap-3">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-500 to-accent-500 shadow-glow">
              <Sparkles className="h-7 w-7 text-white" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">We're growing — join the team</h3>
            <p className="max-w-xl text-sm text-navy-100/90">
              Abhinova is always looking for talented builders, designers, and engineers. Reach out through the contact
              section to start a conversation.
            </p>
            <a
              href="#contact"
              className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-royal-500 to-accent-500 px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              Join Abhinova
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}