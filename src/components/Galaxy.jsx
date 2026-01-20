import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useControls, folder } from 'leva'
import { gsap } from 'gsap'
import * as THREE from 'three'

function Galaxy() {
  const pointsRef = useRef()
  const materialRef = useRef()
  
  // Leva controls for real-time adjustments
  const {
    count,
    size,
    radius,
    branches,
    spin,
    randomness,
    randomnessPower,
    insideColor,
    outsideColor,
    rotationSpeed,
  } = useControls({
    'Galaxy': folder({
      count: { value: 15000, min: 1000, max: 50000, step: 1000 },
      size: { value: 0.02, min: 0.001, max: 0.1, step: 0.001 },
      radius: { value: 5, min: 1, max: 15, step: 0.1 },
      branches: { value: 5, min: 2, max: 10, step: 1 },
      spin: { value: 1.2, min: -3, max: 3, step: 0.1 },
      randomness: { value: 0.4, min: 0, max: 2, step: 0.01 },
      randomnessPower: { value: 3, min: 1, max: 10, step: 0.1 },
    }),
    'Colors': folder({
      insideColor: '#ff6030',
      outsideColor: '#1b3984',
    }),
    'Animation': folder({
      rotationSpeed: { value: 0.15, min: 0, max: 1, step: 0.01 },
    }),
  })
  
  // Generate galaxy geometry
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    const colorInside = new THREE.Color(insideColor)
    const colorOutside = new THREE.Color(outsideColor)
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Position
      const radiusValue = Math.random() * radius
      const spinAngle = radiusValue * spin
      const branchAngle = ((i % branches) / branches) * Math.PI * 2
      
      // Randomness with power curve for more organic look
      const randomX = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * radiusValue
      const randomY = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * radiusValue
      const randomZ = Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * radiusValue
      
      positions[i3] = Math.cos(branchAngle + spinAngle) * radiusValue + randomX
      positions[i3 + 1] = randomY
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radiusValue + randomZ
      
      // Color - gradient from center to edge
      const mixedColor = colorInside.clone()
      mixedColor.lerp(colorOutside, radiusValue / radius)
      
      colors[i3] = mixedColor.r
      colors[i3 + 1] = mixedColor.g
      colors[i3 + 2] = mixedColor.b
    }
    
    return { positions, colors }
  }, [count, radius, branches, spin, randomness, randomnessPower, insideColor, outsideColor])
  
  // Initial animation with GSAP
  useEffect(() => {
    if (pointsRef.current) {
      gsap.from(pointsRef.current.rotation, {
        y: Math.PI * 2,
        duration: 3,
        ease: 'power2.out',
      })
      
      gsap.from(pointsRef.current.scale, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2,
        ease: 'elastic.out(1, 0.5)',
      })
    }
    
    if (materialRef.current) {
      gsap.from(materialRef.current, {
        opacity: 0,
        duration: 2,
        ease: 'power2.inOut',
      })
    }
  }, [])
  
  // Animation loop
  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * rotationSpeed
    }
  })
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={size}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={true}
        transparent={true}
        opacity={0.9}
      />
    </points>
  )
}

export default Galaxy
