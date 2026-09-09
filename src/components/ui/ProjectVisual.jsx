const TINTS = [
  'from-royal-500 via-royal-600 to-navy-900',
  'from-navy-700 via-navy-800 to-navy-950',
  'from-sky-500 via-royal-600 to-navy-900',
  'from-royal-400 via-royal-600 to-indigo-900',
  'from-accent-400 via-orange-500 to-rose-600',
  'from-emerald-400 via-teal-500 to-navy-900',
  'from-violet-500 via-royal-600 to-navy-900',
  'from-cyan-400 via-royal-500 to-navy-900',
]

export default function ProjectVisual({ name, tint = 0, className = '' }) {
  const gradient = TINTS[tint % TINTS.length]
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div
      className={`relative flex h-full min-h-[220px] w-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-accent-500/20 blur-2xl" />
      <span className="font-display text-5xl font-extrabold tracking-tight text-white/90 drop-shadow-lg sm:text-6xl">
        {initials}
      </span>
      <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-white/0 via-white/40 to-white/0" />
    </div>
  )
}