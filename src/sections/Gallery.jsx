import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ExternalLink, ZoomIn } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { GALLERY_ITEMS, GALLERY_FILTERS } from '../data/gallery'
import { useLockBodyScroll } from '../hooks/useHooks'

const TINTS = [
  'from-royal-500 via-royal-600 to-navy-900',
  'from-navy-700 via-navy-800 to-navy-950',
  'from-sky-500 via-royal-600 to-navy-900',
  'from-accent-400 via-orange-500 to-rose-600',
  'from-emerald-400 via-teal-500 to-navy-900',
  'from-violet-500 via-royal-600 to-navy-900',
  'from-cyan-400 via-royal-500 to-navy-900',
]

function GalleryTile({ item, tint, onOpen, expanded = false }) {
  return (
    <button
      onClick={() => onOpen(item)}
      className={`group relative w-full overflow-hidden rounded-3xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/50 ${expanded ? 'aspect-[4/3]' : ''}`}
      aria-label={`Open ${item.title}`}
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="min-h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${TINTS[tint % TINTS.length]} transition-transform duration-500 group-hover:scale-105`}
          style={{ minHeight: expanded ? undefined : undefined }}
        >
          <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
          <span className="font-display text-3xl font-extrabold text-white/85 drop-shadow-lg">
            {item.title.split(' ')[0]}
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white drop-shadow">{item.title}</p>
          <p className="text-[11px] text-white/75">{item.category}</p>
        </div>
        <ZoomIn className="ml-auto h-4 w-4 shrink-0 text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </button>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [items, setItems] = useState(GALLERY_ITEMS)
  const [active, setActive] = useState(null)
  useLockBodyScroll(active !== null)

  useEffect(() => {
    setItems(filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter))
  }, [filter])

  const step = useCallback(
    (dir) => {
      setActive((cur) => {
        if (cur === null) return cur
        const idx = items.findIndex((i) => i.id === cur.id)
        const next = (idx + dir + items.length) % items.length
        return items[next]
      })
    },
    [items]
  )

  useEffect(() => {
    if (active === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active, step])

  const activeIndex = active ? items.findIndex((i) => i.id === active.id) : -1

  return (
    <section id="gallery" className="section scroll-mt-20 bg-navy-50/40">
      <div className="container-x">
        <SectionHeading
          tag="Gallery"
          title={
            <>
              Design, In <span className="text-gradient">Every Dimension</span>
            </>
          }
          description="Real work delivered by ABHINOVA — websites, stores, apps and branding, live and in production."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter gallery">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/40 ${
                filter === f
                  ? 'bg-royal-500 text-white shadow-glow'
                  : 'bg-white text-navy-700 ring-1 ring-navy-100 hover:ring-royal-500/40'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => {
              const big = i % 5 === 0
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={big ? 'col-span-2 row-span-2' : ''}
                >
                  <GalleryTile item={item} tint={item.tint} onOpen={setActive} expanded={big} />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {active && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Image lightbox"
                className="fixed inset-0 z-[110] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="absolute inset-0 bg-navy-950/90 backdrop-blur-sm" onClick={() => setActive(null)} aria-hidden="true" />
                <motion.div
                  initial={{ scale: 0.94, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 w-full max-w-3xl"
                >
                  <button
                    onClick={() => setActive(null)}
                    aria-label="Close lightbox"
                    className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <div className="overflow-hidden rounded-3xl bg-white shadow-card">
                    <div className="relative flex h-[300px] items-center justify-center bg-navy-950 sm:h-[420px]">
                      {active.image ? (
                        <img
                          src={active.image}
                          alt={active.title}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <>
                          <div className={`absolute inset-0 bg-gradient-to-br ${TINTS[active.tint % TINTS.length]}`} aria-hidden="true" />
                          <span className="relative font-display text-6xl font-extrabold text-white/85 drop-shadow-lg">
                            {active.title.split(' ')[0]}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 p-5">
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy-900">{active.title}</h3>
                        <p className="text-sm text-navy-500">{active.category}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => step(-1)}
                          aria-label="Previous image"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-700 transition hover:bg-navy-50"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <span className="min-w-10 text-center text-sm font-semibold text-navy-500">
                          {activeIndex + 1} / {items.length}
                        </span>
                        <button
                          onClick={() => step(1)}
                          aria-label="Next image"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-700 transition hover:bg-navy-50"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                        {active.href && (
                          <a
                            href={active.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${active.title}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-500 text-white transition hover:bg-royal-600"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}