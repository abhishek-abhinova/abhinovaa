import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Line, Float } from '@react-three/drei'
import { usePrefersReducedMotion } from '../hooks/useHooks'
import { GLOBAL_COUNTRIES } from '../data/site'

const R = 1.72

function toVec(lat, lon, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  return [
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ]
}

function LongitudeLines() {
  const lines = useMemo(() => {
    const arr = []
    for (let i = 0; i < 12; i++) {
      const pts = []
      for (let j = 0; j <= 24; j++) {
        const phi = (j / 24) * Math.PI
        const theta = (i / 12) * Math.PI * 2
        pts.push([
          -R * Math.sin(phi) * Math.cos(theta),
          R * Math.cos(phi),
          R * Math.sin(phi) * Math.sin(theta),
        ])
      }
      arr.push(pts)
    }
    return arr
  }, [])
  return (
    <group>
      {lines.map((pts, i) => (
        <Line key={i} points={pts} color="#3d6bff" transparent opacity={0.14} lineWidth={1} />
      ))}
    </group>
  )
}

function LatitudeLines() {
  const lines = useMemo(() => {
    const arr = []
    for (let i = 1; i < 6; i++) {
      const pts = []
      const phi = (i / 6) * Math.PI
      for (let j = 0; j <= 48; j++) {
        const theta = (j / 48) * Math.PI * 2
        pts.push([
          -R * Math.sin(phi) * Math.cos(theta),
          R * Math.cos(phi),
          R * Math.sin(phi) * Math.sin(theta),
        ])
      }
      arr.push(pts)
    }
    return arr
  }, [])
  return (
    <group>
      {lines.map((pts, i) => (
        <Line key={i} points={pts} color="#3d6bff" transparent opacity={0.14} lineWidth={1} />
      ))}
    </group>
  )
}

function CountryMarkers() {
  const markers = GLOBAL_COUNTRIES.map((c, i) => {
    const pos = toVec(c.lat, c.lon)
    return {
      pos,
      color: i % 2 === 0 ? '#ff9500' : '#5b8cff',
      name: c.name,
    }
  })
  return (
    <group>
      {markers.map((m, i) => (
        <group key={i}>
          <mesh position={m.pos}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color={m.color} />
          </mesh>
          <Float speed={2} floatIntensity={0.8} rotationIntensity={0}>
            <sprite position={m.pos.map((v) => v * 1.12)} scale={[0.12, 0.12, 1]}>
              <spriteMaterial color={m.color} transparent opacity={0.75} blending={THREE.AdditiveBlending} />
            </sprite>
          </Float>
          <Line
            points={[
              [0, 0, 0],
              m.pos,
            ]}
            color={m.color}
            transparent
            opacity={0.3}
            lineWidth={0.5}
          />
        </group>
      ))}
    </group>
  )
}

export default function Globe({ low = false }) {
  const group = useRef(null)
  const reduced = usePrefersReducedMotion()

  useFrame((state, delta) => {
    if (!group.current || reduced) return
    group.current.rotation.y += delta * 0.12
    const { x, y } = state.pointer
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.08, 0.04)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, x * 0.04, 0.04)
  })

  return (
    <group ref={group}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={1.1} />
      <pointLight position={[-3, 2, 2]} intensity={0.5} color="#ff9500" />
      <LongitudeLines />
      <LatitudeLines />
      <CountryMarkers />
      {!low && (
        <>
          <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
            <torusGeometry args={[R + 0.22, 0.012, 16, 120]} />
            <meshBasicMaterial color="#ff9500" transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, -0.5, 0]}>
            <torusGeometry args={[R + 0.4, 0.008, 16, 120]} />
            <meshBasicMaterial color="#3d6bff" transparent opacity={0.4} />
          </mesh>
        </>
      )}
    </group>
  )
}