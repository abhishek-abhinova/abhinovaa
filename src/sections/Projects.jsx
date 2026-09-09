import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Check, FolderOpen, Search, Rocket } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectVisual from '../components/ui/ProjectVisual'
import Modal from '../components/ui/Modal'
import { PROJECTS, PROJECT_FILTERS, projectModalContent } from '../data/projects'
import { whatsappLink } from '../utils/links'

const PAGE_SIZE = 6

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [selected, setSelected] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowModal(false)
        setQuery('')
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const liveCount = useMemo(() => PROJECTS.filter((p) => p.status === 'live').length, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      if (filter !== 'All' && p.category !== filter) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q) ||
        (p.tag || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q)
      )
    })
  }, [filter, query])

  const shown = filtered.slice(0, visible)
  const hasMore = visible < filtered.length

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [filter, query])

  const openProject = (p) => {
    setSelected(p)
    setShowModal(true)
  }

  const content = selected ? projectModalContent(selected) : null

  return (
    <section id="projects" className="section scroll-mt-20 bg-navy-950 text-white">
      <div className="absolute inset-0 grid-bg opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          light
          tag="Portfolio"
          title={
            <>
              Work We've <span className="text-gradient">Built</span>
            </>
          }
          description="A complete portfolio of websites, stores, platforms and digital solutions delivered by ABHINOVA."
        />

        <div className="mx-auto mt-8 flex max-w-md items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur transition focus-within:border-royal-500/60 focus-within:bg-white/10">
          <Search className="h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full bg-transparent text-sm text-white placeholder:text-navy-300 focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter projects">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 ${
                filter === f
                  ? 'bg-royal-500 text-white shadow-glow'
                  : 'bg-white/5 text-navy-100 ring-1 ring-white/15 hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
          <p className="text-sm font-medium text-navy-100">
            Showing <span className="font-bold text-white">{filtered.length}</span> of{' '}
            <span className="font-bold text-white">{PROJECTS.length}</span> projects
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400 ring-1 ring-emerald-400/20">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            {liveCount}+ Live Projects
          </span>
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white text-navy-900 shadow-soft transition-transform duration-300 hover:-translate-y-1.5"
              >
                <button
                  onClick={() => openProject(project)}
                  className="flex w-full flex-1 flex-col text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/50"
                  aria-label={`View project: ${project.name}`}
                >
                  <div className="relative overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.name} website screenshot`}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = '/placeholders/project.svg'
                        }}
                        className="h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 sm:h-52"
                      />
                    ) : (
                      <ProjectVisual name={project.name} tint={i} className="transition-transform duration-500 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <span className="absolute left-3 top-3 rounded-full bg-navy-900/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                      {project.category}
                    </span>
                    {project.status === 'coming-soon' && (
                      <span className="absolute right-3 top-3 rounded-full bg-accent-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold">{project.name}</h3>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-navy-600">{project.focus}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(project.technology.length > 0
                        ? project.technology.slice(0, 3)
                        : ['Details on request']
                      ).map((t) => (
                        <span key={t} className="rounded-md bg-navy-50 px-2 py-1 text-[10px] font-semibold text-navy-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
                {project.status === 'live' && project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} website`}
                    title="Visit site"
                    className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-soft backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-royal-500 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-white/20 bg-white/5 py-14 text-center">
            <FolderOpen className="h-10 w-10 text-navy-300" />
            <p className="text-sm font-medium text-navy-100">No projects matched your search.</p>
            <p className="text-xs text-navy-300">Try a different keyword or filter, or get in touch to become our next success story.</p>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="btn-secondary inline-flex bg-white/5 text-white ring-1 ring-white/20 hover:border-royal-500 hover:text-white"
            >
              Load More Projects
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <Modal open={showModal && !!selected} onClose={() => setShowModal(false)} labelledBy="project-modal-title" maxWidth="max-w-2xl">
        {selected && content && (
          <div>
            {selected.image ? (
              <div className="relative h-52 w-full overflow-hidden sm:h-64">
                <img
                  src={selected.image}
                  alt={`${selected.name} website preview`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/placeholders/project.svg'
                  }}
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-900/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {selected.category}
                </span>
                {selected.status === 'coming-soon' && (
                  <span className="absolute right-4 top-4 rounded-full bg-accent-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                    Coming Soon
                  </span>
                )}
              </div>
            ) : (
              <div className="relative flex h-52 w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-navy-900 via-royal-700 to-accent-600 sm:h-64">
                <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
                <span className="relative font-display text-4xl font-extrabold tracking-tight text-white/90 sm:text-5xl">
                  {selected.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </span>
                <span className="relative rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">
                  Preview coming soon
                </span>
                {selected.status === 'coming-soon' && (
                  <span className="absolute right-4 top-4 rounded-full bg-accent-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                    Coming Soon
                  </span>
                )}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pr-8">
                <h3 id="project-modal-title" className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {selected.name}
                </h3>
                <span className="hidden shrink-0 rounded-full bg-royal-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-royal-600 sm:inline-flex">
                  {selected.tag || selected.category}
                </span>
              </div>
              {selected.location && <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-navy-400">{selected.location}</p>}

              <div className="mt-5 grid gap-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-royal-500">Overview</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{content.overview}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-royal-500">Challenge</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{content.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-royal-500">Solution</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{content.solution}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-royal-500">Features</h4>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {content.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3.5 py-2.5 text-sm font-medium text-navy-700">
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                {content.technology.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-royal-500">Technology</h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {content.technology.map((t) => (
                        <span key={t} className="rounded-lg bg-royal-500/10 px-3 py-1.5 text-xs font-semibold text-royal-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selected.status === 'live' ? (
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full">
                  <ExternalLink className="h-4 w-4" />
                  View Live Project
                </a>
              ) : (
                <a
                  href={whatsappLink(`Hi Abhinova, I'd like to know more about the ${selected.name} project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 w-full"
                >
                  <Rocket className="h-4 w-4" />
                  Request Project Details
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}