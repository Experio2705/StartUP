import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { colors } from '../../design/tokens.js'

const RING_MATERIALS = {
  metal: {
    color: colors.mist,
    metalness: 1,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  },
  electric: {
    color: colors.electric,
    metalness: 0.6,
    roughness: 0.22,
    clearcoat: 0.8,
    emissive: colors.electric,
    emissiveIntensity: 0.25,
  },
}

const RINGS = [
  {
    radius: 1.5,
    tube: 0.014,
    rotation: [1.2, 0.2, 0],
    speed: 0.35,
    material: 'metal',
    satellite: { color: colors.electricSoft, size: 0.07 },
  },
  {
    radius: 1.95,
    tube: 0.02,
    rotation: [0.35, 0.9, 0.4],
    speed: -0.22,
    material: 'electric',
    satellite: { color: colors.signal, size: 0.06 },
  },
  {
    radius: 2.4,
    tube: 0.008,
    rotation: [1.7, -0.6, 0.2],
    speed: 0.16,
    material: 'metal',
    satellite: { color: colors.white, size: 0.05 },
  },
]

function Particles({ count = 140, reduced }) {
  const ref = useRef(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const random = (seed) => {
      const value = Math.sin(seed * 127.1) * 43758.5453
      return value - Math.floor(value)
    }

    for (let i = 0; i < count; i++) {
      const r = 1.6 + random(i * 3 + 1) * 1.6
      const theta = random(i * 3 + 2) * Math.PI * 2
      const phi = Math.acos(2 * random(i * 3 + 3) - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!reduced && ref.current) ref.current.rotation.y += delta * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={colors.electricSoft}
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/**
 * Orbital centrepiece: glowing core, three orbiting rings with satellites,
 * particle field. All geometry is procedural; no external models.
 */
export default function OrbitalObject({ reduced = false }) {
  const groupRef = useRef(null)
  const coreRef = useRef(null)
  const ringRefs = useRef([])
  const spin = useRef(0)
  const { pointer, viewport } = useThree()

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return

    const dt = Math.min(delta, 0.05)
    const k = reduced ? 0 : 1
    const t = state.clock.elapsedTime

    spin.current += dt * 0.12 * k
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, spin.current + pointer.x * 0.35 * k, 4, dt)
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -pointer.y * 0.2 * k, 4, dt)
    group.position.y = Math.sin(t * 0.9) * 0.07 * k

    const fit = THREE.MathUtils.clamp(Math.min(viewport.width, viewport.height) / 5.4, 0.5, 1)
    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, fit, 5, dt))

    if (coreRef.current) {
      coreRef.current.rotation.set(t * 0.2 * k, t * 0.3 * k, 0)
    }

    ringRefs.current.forEach((ring, i) => {
      if (ring) ring.rotation.z += dt * RINGS[i].speed * k
    })
  })

  return (
    <>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2} position={[0, 5, -4]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[-6, 0, 3]} scale={[4, 10, 1]} color={colors.electricSoft} />
        <Lightformer form="ring" intensity={1.5} position={[4, -2, 4]} scale={3} color={colors.signal} />
      </Environment>

      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-3, -1.5, 2]} intensity={40} color={colors.electric} distance={10} decay={2} />
      <pointLight position={[3, -2, -1]} intensity={14} color={colors.signal} distance={8} decay={2} />

      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[0.55, 48, 48]} />
          <meshStandardMaterial
            color={colors.electric}
            emissive={colors.electric}
            emissiveIntensity={0.9}
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial color={colors.electricSoft} wireframe transparent opacity={0.28} depthWrite={false} />
        </mesh>

        <mesh>
          <sphereGeometry args={[1.35, 32, 32]} />
          <meshBasicMaterial
            color={colors.electric}
            transparent
            opacity={0.06}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {RINGS.map((ring, i) => (
          <group key={i} rotation={ring.rotation}>
            <mesh ref={(el) => { ringRefs.current[i] = el }}>
              <torusGeometry args={[ring.radius, ring.tube, 16, 160]} />
              <meshPhysicalMaterial {...RING_MATERIALS[ring.material]} />

              <mesh position={[ring.radius, 0, 0]}>
                <sphereGeometry args={[ring.satellite.size, 16, 16]} />
                <meshStandardMaterial
                  color={ring.satellite.color}
                  emissive={ring.satellite.color}
                  emissiveIntensity={0.8}
                />
              </mesh>
            </mesh>
          </group>
        ))}

        <Particles count={140} reduced={reduced} />
      </group>
    </>
  )
}
