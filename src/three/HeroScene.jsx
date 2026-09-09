import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float, Line, RoundedBox, Sparkles, ContactShadows, Html } from '@react-three/drei'
import { Bot, TrendingUp, Database, IndianRupee } from 'lucide-react'
import { usePrefersReducedMotion } from '../hooks/useHooks'
import { dashboardTexture, phoneTexture, crmTexture } from './textures'

function Laptop({ texture }) {
  return (
    <group rotation={[0, -0.5, 0]}>
      <group position={[0, 0.62, 0]} rotation={[-Math.PI / 2 - 0.42, 0, 0]}>
        <RoundedBox args={[2.35, 1.5, 0.06]} radius={0.04} smoothness={3} position={[0, 0.06, 0]}>
          <meshStandardMaterial color="#0d1b3d" metalness={0.55} roughness={0.22} emissive="#0a1430" emissiveIntensity={0.2} />
        </RoundedBox>
        <mesh position={[0, 0.065, 0.032]}>
          <planeGeometry args={[2.16, 1.32]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.66, 0.047]}>
          <boxGeometry args={[2.2, 0.016, 0.016]} />
          <meshBasicMaterial color="#38bdf8" toneMapped={false} />
        </mesh>
      </group>
      <RoundedBox args={[1.7, 0.06, 1.1]} radius={0.02} smoothness={2} position={[0, 0.03, 0.4]}>
        <meshStandardMaterial color="#0e1c42" metalness={0.6} roughness={0.3} emissive="#0a1430" emissiveIntensity={0.15} />
      </RoundedBox>
      <mesh position={[0.36, 0.045, 0.94]}>
        <planeGeometry args={[0.55, 0.02]} />
        <meshBasicMaterial color="#ff9500" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Smartphone({ texture }) {
  return (
    <group rotation={[0, 0.6, 0.08]}>
      <RoundedBox args={[0.72, 1.42, 0.07]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color="#0e1c42" metalness={0.65} roughness={0.25} emissive="#0a1430" emissiveIntensity={0.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.038]}>
        <planeGeometry args={[0.62, 1.3]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.72, 0.038]}>
        <circleGeometry args={[0.012, 16]} />
        <meshBasicMaterial color="#38bdf8" toneMapped={false} />
      </mesh>
    </group>
  )
}

function CrmPanel({ texture }) {
  return (
    <group rotation={[0.04, 0.5, 0.02]}>
      <RoundedBox args={[1.7, 1.16, 0.05]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#0d1b3d" metalness={0.55} roughness={0.22} emissive="#0a1430" emissiveIntensity={0.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[1.55, 1.02]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[-0.62, 0.32, 0.02]}>
        <circleGeometry args={[0.05, 24]} />
        <meshBasicMaterial color="#ff9500" toneMapped={false} />
      </mesh>
      <mesh position={[0.66, 0.3, 0.02]}>
        <circleGeometry args={[0.04, 24]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
    </group>
  )
}

function AiOrb({ low }) {
  const orb = useRef(null)
  const inner = useRef(null)
  const halo = useRef(null)
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (orb.current) orb.current.rotation.y += delta * 0.25
    if (inner.current) {
      inner.current.rotation.z = Math.sin(t * 0.6) * 0.3
      inner.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.06)
    }
    if (halo.current) {
      const m = ((0.55 + 0.45 * Math.sin(t * 1.8)) * 0.9).toFixed(3)
      halo.current.material.opacity = parseFloat(m)
    }
  })
  return (
    <group>
      <group ref={orb}>
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial color="#2b4dd8" wireframe emissive="#3366ff" emissiveIntensity={0.8} />
        </mesh>
      </group>
      <mesh ref={inner}>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshStandardMaterial color="#3d6bff" emissive="#3366ff" emissiveIntensity={1.1} roughness={0.2} />
      </mesh>
      <mesh ref={halo} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 48]} />
        <meshBasicMaterial color="#3d6bff" transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[0.72, 0.012, 12, 64]} />
        <meshBasicMaterial color="#ff9500" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[Math.PI / 3, -0.3, 0]}>
        <torusGeometry args={[0.9, 0.008, 12, 64]} />
        <meshBasicMaterial color="#3d6bff" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

function OrbitRings() {
  const ref = useRef(null)
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.05
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08
    }
  })
  return (
    <group ref={ref} position={[0, 0.55, -0.3]} rotation={[Math.PI / 2.55, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[1.15, 0.009, 12, 96]} />
        <meshBasicMaterial color="#3366ff" transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[1.5, 0.006, 12, 96]} />
        <meshBasicMaterial color="#ff9500" transparent opacity={0.28} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 5, 0]}>
        <torusGeometry args={[1.85, 0.005, 12, 96]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.16} toneMapped={false} />
      </mesh>
    </group>
  )
}

function AbstractShapes({ low }) {
  const shapes = useRef(null)
  useFrame((state, delta) => {
    if (low || !shapes.current) return
    shapes.current.rotation.y += delta * 0.12
    shapes.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08
  })
  return (
    <group ref={shapes}>
      <mesh position={[2.3, -0.6, -1.3]} rotation={[0.4, 1.1, 0.2]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#3d6bff" roughness={0.3} metalness={0.45} />
      </mesh>
      <mesh position={[-2.35, -0.9, -1.2]} rotation={[1.2, 0.5, 0.3]}>
        <torusKnotGeometry args={[0.26, 0.09, 64, 8]} />
        <meshStandardMaterial color="#ff9500" roughness={0.35} metalness={0.45} />
      </mesh>
      <mesh position={[0.4, -1.65, -1.5]}>
        <boxGeometry args={[0.34, 0.34, 0.34]} />
        <meshStandardMaterial color="#5b8cff" roughness={0.4} metalness={0.35} />
      </mesh>
    </group>
  )
}

function ParticleField({ count }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    return arr
  }, [count])
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = Math.random()
      const c = r > 0.82 ? new THREE.Color('#ff9500') : new THREE.Color('#7ea0ff')
      arr[i * 3] = c.r
      arr[i * 3 + 1] = c.g
      arr[i * 3 + 2] = c.b
    }
    return arr
  }, [count])
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return g
  }, [positions, colors])
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })
  return (
    <points ref={ref} geometry={geom}>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Connections() {
  return (
    <group>
      <Line points={[[-1.1, 0.1, 0.4], [1.5, 0.6, -0.3]]} color="#3366ff" transparent opacity={0.35} lineWidth={1} />
      <Line points={[[1.7, 1.1, -0.2], [1.5, -0.4, 0.4]]} color="#ff9500" transparent opacity={0.3} lineWidth={1} />
      <Line points={[[-1.6, 0.9, 0.7], [0.9, 1.2, -0.5]]} color="#5b8cff" transparent opacity={0.28} lineWidth={1} />
    </group>
  )
}

function HeroPills({ low }) {
  if (low) return null
  const base = 'whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold'
  return (
    <group>
      <Html position={[2.2, -0.3, 0.35]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
        <div className={`glass ${base} text-navy-800 shadow-soft`}>
          <span className="inline-flex items-center gap-1.5">
            <IndianRupee className="h-3 w-3 text-accent-500" />
            7,999+ Websites
          </span>
        </div>
      </Html>
      <Html position={[-2.15, 1.75, 0.5]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
        <div className={`glass ${base} text-navy-800 shadow-soft`}>
          <span className="inline-flex items-center gap-1.5">
            <Bot className="h-3 w-3 text-royal-500" />
            AI AutoPilot
          </span>
        </div>
      </Html>
      <Html position={[1.95, 2.15, -0.6]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
        <div className={`glass ${base} text-navy-800 shadow-soft`}>
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3 w-3 text-emerald-500" />
            CRM Synced
          </span>
        </div>
      </Html>
      <Html position={[-0.4, -1.7, 1]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
        <div className={`glass ${base} text-navy-800 shadow-soft`}>
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp className="h-3 w-3 text-emerald-500" />
            Leads +23%
          </span>
        </div>
      </Html>
    </group>
  )
}

export default function HeroScene({ low = false }) {
  const group = useRef(null)
  const reduced = usePrefersReducedMotion()
  const dash = useMemo(() => dashboardTexture(), [])
  const phone = useMemo(() => phoneTexture(), [])
  const crm = useMemo(() => crmTexture(), [])
  const particleCount = low ? 40 : 130

  useFrame((state) => {
    if (!group.current || reduced) return
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(t * 0.35) * 0.14 + x * 0.18,
      0.04
    )
    group.current.rotation.x = THREE.MathUtils.clamp(
      THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.12, 0.04),
      -0.2,
      0.2
    )
    group.current.position.y = 0.15 + Math.sin(t * 0.45) * 0.06
  })

  return (
    <group ref={group} position={[0, 0.15, 0]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} />
      <directionalLight position={[-4, -3, -4]} intensity={0.35} color="#5b8cff" />
      <pointLight position={[3, 2, 3]} intensity={0.7} color="#3366ff" distance={12} />
      <pointLight position={[-3, -2, 3]} intensity={0.6} color="#ff9500" distance={10} />
      <pointLight position={[0, 2.5, -5]} intensity={1.4} color="#5b8cff" distance={14} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <circleGeometry args={[5.5, 64]} />
        <meshBasicMaterial color="#3366ff" transparent opacity={0.07} depthWrite={false} />
      </mesh>

      {!low && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.47, 0]}>
          <gridHelper args={[16, 16, '#3a63b8', '#1e346b']} material-transparent material-opacity={0.3} />
        </mesh>
      )}

      {!low && <ContactShadows position={[0, -1.45, 0]} opacity={0.42} scale={10} blur={2.6} far={2.6} resolution={256} color="#0f1f45" />}

      <ParticleField count={particleCount} />
      {!low && <Sparkles count={70} scale={[9, 6, 4]} size={2} speed={0.35} color="#9db8ff" opacity={0.55} />}
      {!low && <OrbitRings />}

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <Laptop texture={dash} />
      </Float>
      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.8} position={[1.85, -0.95, 0.4]}>
        <Smartphone texture={phone} />
      </Float>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.7} position={[-1.75, 1.25, 0.7]}>
        <CrmPanel texture={crm} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.9} position={[1.95, 1.35, -0.7]}>
        <AiOrb low={low} />
      </Float>
      {!low && <AbstractShapes />}
      {!low && <Connections />}
      {!low && <HeroPills />}
    </group>
  )
}