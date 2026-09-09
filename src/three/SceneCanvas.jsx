import { Suspense, lazy, memo, useState, Component } from 'react'
import { Canvas } from '@react-three/fiber'
import { useInView, useMediaQuery } from '../hooks/useHooks'

const HeroScene = lazy(() => import('./HeroScene'))
const Globe = lazy(() => import('./Globe'))

function CanvasLoader() {
  return <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true" />
}

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('[3D] scene failed, using fallback:', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function HeroFallback() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_30%,rgba(51,102,255,0.22),transparent_62%)]" />
      <div className="absolute left-1/2 top-1/2 w-[76%] max-w-[360px] -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-2xl border border-navy-100 bg-[#0d1b3d] p-3 shadow-card">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-royal-400" />
            <span className="h-2 w-2 rounded-full bg-accent-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-auto h-1.5 w-14 rounded-full bg-navy-700" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ['Visitors', '8.4k'],
              ['Conversions', '12%'],
              ['Revenue', '₹1.8L'],
            ].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-navy-800 p-2">
                <p className="text-[8px] font-semibold uppercase tracking-wide text-navy-300">{l}</p>
                <p className="text-sm font-bold text-white">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-14 items-end gap-1.5 rounded-lg bg-navy-800 p-2">
            {[40, 65, 48, 80, 58, 92, 70, 100, 84].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-sm ${i === 7 ? 'bg-gradient-to-t from-royal-500 to-accent-400' : 'bg-royal-500/70'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="mx-auto -mt-1 h-2.5 w-[56%] rounded-b-xl bg-navy-900/90" />
      </div>

      <div className="absolute bottom-[2%] right-[2%] w-[96px] rotate-6 animate-float rounded-2xl border border-navy-100 bg-[#121c38] p-1.5 shadow-card">
        <div className="mb-1 flex justify-center gap-1">
          <span className="h-1 w-6 rounded-full bg-navy-600" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {['#3d6bff', '#ff9500', '#22b573', '#7a5cff', '#0ea5e9', '#f43f5e'].map((c, i) => (
            <span key={i} className="aspect-square rounded-md" style={{ background: c }} />
          ))}
        </div>
      </div>

      <div className="absolute left-[0%] top-[6%] w-[132px] rounded-xl border border-navy-100 bg-[#0d1b3d] p-2 shadow-card">
        {[
          ['Leads', 70],
          ['Customers', 55],
          ['Sales', 88],
        ].map(([l, p]) => (
          <div key={l} className="mb-1.5 last:mb-0">
            <p className="text-[8px] font-semibold text-navy-300">{l}</p>
            <div className="h-1.5 w-full rounded-full bg-navy-800">
              <div className="h-full rounded-full bg-gradient-to-r from-royal-500 to-accent-400" style={{ width: `${p}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-[10%] left-[10%] h-12 w-12 animate-float rounded-full bg-[radial-gradient(circle_at_35%_30%,#5b8cff,#2b4dd8)] shadow-glow" style={{ animationDelay: '1.4s' }} />
      <div className="absolute right-[8%] top-[12%] h-3 w-3 animate-float rounded-full bg-accent-400 shadow-glow" style={{ animationDelay: '2.2s' }} />
    </div>
  )
}

function GlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="absolute h-28 w-28 rounded-full border border-royal-400/40" />
      <div className="absolute h-48 w-48 rounded-full border border-royal-400/15" />
      <div className="relative h-32 w-32 animate-float rounded-full border border-royal-400/50 bg-[radial-gradient(circle_at_32%_28%,#3d6bff,#0f1f45_70%)] shadow-glow">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-royal-400/50" />
        <div className="absolute inset-y-0 left-1/2 h-full w-px -translate-x-1/2 bg-royal-400/40" />
        <div className="absolute inset-0 rounded-full border-4 border-accent-400/20" />
      </div>
    </div>
  )
}

function SceneCanvas({ type = 'hero', className = '', style = {} }) {
  const [ref, inView] = useInView({ threshold: 0.05 })
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [webgl] = useState(() => supportsWebGL())

  const fallback = type === 'hero' ? <HeroFallback /> : <GlobeFallback />

  return (
    <div ref={ref} className={`relative ${className}`} style={style} aria-hidden="true">
      {inView &&
        (webgl ? (
          <SceneErrorBoundary fallback={fallback}>
            <Canvas
              camera={{ position: [0, 0, 8.5], fov: 35 }}
              dpr={isMobile ? [1, 1.5] : [1, 2]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
                failIfMajorPerformanceCaveat: false,
              }}
              style={{ position: 'absolute', inset: 0 }}
            >
              <Suspense fallback={null}>
                {type === 'hero' ? <HeroScene low={isMobile} /> : <Globe low={isMobile} />}
              </Suspense>
            </Canvas>
          </SceneErrorBoundary>
        ) : (
          fallback
        ))}
      <CanvasLoader />
    </div>
  )
}

export default memo(SceneCanvas)