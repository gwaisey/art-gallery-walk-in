import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Cube() {
  const ref = useRef()
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.6
    ref.current.rotation.x += delta * 0.3
  })
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.35} />
    </mesh>
  )
}

export default function App() {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#111' }}>
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={2.5} />
        <Cube />
      </Canvas>
    </div>
  )
}