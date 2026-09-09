export default function Logo({ className = '' }) {
  return (
    <a href="#home" className={`group inline-flex items-center justify-center ${className}`} aria-label="Abhinova — home">
      <span className="relative flex h-11 w-36 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-navy-100 shadow-soft sm:h-12 sm:w-44">
        <img
          src="/nav.png"
          alt="Abhinova logo"
          loading="eager"
          decoding="async"
          className="relative h-[72%] w-[92%] object-contain transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const fallback = e.currentTarget.parentElement.querySelector('.l-fallback')
            if (fallback) fallback.style.display = 'flex'
          }}
        />
        <span className="l-fallback absolute inset-0 hidden items-center justify-center font-display text-lg font-extrabold text-navy-900">
          A
        </span>
      </span>
    </a>
  )
}