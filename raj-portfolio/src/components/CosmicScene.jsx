import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'

function FloatingShapes({ mouse }) {
  const group = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = t * 0.06 + mouse.x * 0.4
    group.current.rotation.x = mouse.y * 0.25
  })

  return (
    <group ref={group}>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh position={[3.2, 0.8, -2.5]} rotation={[0.4, 0.6, 0]}>
          <torusGeometry args={[1.1, 0.025, 12, 80]} />
          <meshStandardMaterial color="#0ea5a4" wireframe transparent opacity={0.55} />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.9} floatIntensity={0.9}>
        <mesh position={[-3, -0.5, -1.8]}>
          <icosahedronGeometry args={[0.65, 1]} />
          <meshStandardMaterial
            color="#7c3aed"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={1.1} floatIntensity={1.4}>
        <mesh position={[0.5, 1.8, -3.2]} rotation={[0.8, 0.3, 0.2]}>
          <octahedronGeometry args={[0.45]} />
          <meshStandardMaterial color="#06b6d4" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.7}>
        <mesh position={[-1.5, -1.2, -2]}>
          <dodecahedronGeometry args={[0.35]} />
          <meshStandardMaterial
            color="#a855f7"
            transparent
            opacity={0.15}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </Float>
    </group>
  )
}

function ParticleDust({ count = 120 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#0ea5a4" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function SceneContent({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[8, 8, 6]} intensity={0.9} color="#0ea5a4" />
      <pointLight position={[-8, -4, 4]} intensity={0.5} color="#7c3aed" />
      <Stars radius={90} depth={60} count={2500} factor={3.5} saturation={0} fade speed={0.8} />
      <ParticleDust />
      <FloatingShapes mouse={mouse} />
    </>
  )
}

export default function CosmicScene({ mouse }) {
  return (
    <div className="cosmic-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <SceneContent mouse={mouse} />
      </Canvas>
    </div>
  )
}
