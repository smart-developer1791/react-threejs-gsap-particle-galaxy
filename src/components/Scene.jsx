import { useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Stars, Preload } from '@react-three/drei'
import { gsap } from 'gsap'
import Galaxy from './Galaxy'

// Mouse-following camera component
function CameraRig() {
  const { camera, mouse } = useThree()
  const targetPosition = useRef({ x: 0, y: 0 })
  
  useEffect(() => {
    // Initial camera animation with GSAP
    gsap.from(camera.position, {
      z: 15,
      y: 8,
      duration: 2.5,
      ease: 'power3.out',
    })
    
    gsap.from(camera.rotation, {
      x: -0.5,
      duration: 2,
      ease: 'power2.out',
    })
  }, [camera])
  
  useFrame(() => {
    // Smooth camera follow
    targetPosition.current.x = mouse.x * 2
    targetPosition.current.y = mouse.y * 1.5
    
    camera.position.x += (targetPosition.current.x - camera.position.x) * 0.02
    camera.position.y += (targetPosition.current.y + 2 - camera.position.y) * 0.02
    
    camera.lookAt(0, 0, 0)
  })
  
  return null
}

// Animated stars background
function AnimatedStars() {
  const starsRef = useRef()
  
  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.x += delta * 0.01
      starsRef.current.rotation.y += delta * 0.005
    }
  })
  
  return (
    <Stars
      ref={starsRef}
      radius={100}
      depth={80}
      count={5000}
      factor={4}
      saturation={0}
      fade
      speed={1}
    />
  )
}

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 5], fov: 75, near: 0.1, far: 200 }}
      gl={{ 
        antialias: true, 
        alpha: false,
        powerPreference: 'high-performance'
      }}
      dpr={[1, 2]}
      style={{ position: 'absolute', inset: 0 }}
    >
      {/* Background color */}
      <color attach="background" args={['#0a0a0f']} />
      
      {/* Fog for depth */}
      <fog attach="fog" args={['#0a0a0f', 5, 25]} />
      
      {/* Camera animation & mouse tracking */}
      <CameraRig />
      
      {/* Background stars */}
      <AnimatedStars />
      
      {/* Main galaxy */}
      <Galaxy />
      
      {/* Orbit controls for manual interaction */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        enableRotate={true}
        zoomSpeed={0.5}
        minDistance={2}
        maxDistance={15}
        autoRotate={false}
        makeDefault
      />
      
      {/* Preload all assets */}
      <Preload all />
    </Canvas>
  )
}

export default Scene
