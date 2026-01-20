import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function useGalaxyAnimation(ref, options = {}) {
  const {
    duration = 2,
    ease = 'power3.out',
    delay = 0,
    onComplete = null,
  } = options
  
  const timeline = useRef(null)
  
  useEffect(() => {
    if (!ref.current) return
    
    timeline.current = gsap.timeline({
      paused: false,
      onComplete,
    })
    
    // Scale in animation
    timeline.current.from(ref.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration,
      ease: 'elastic.out(1, 0.5)',
      delay,
    })
    
    // Rotation animation
    timeline.current.from(
      ref.current.rotation,
      {
        y: Math.PI * 2,
        duration: duration * 1.5,
        ease,
      },
      '<'
    )
    
    return () => {
      if (timeline.current) {
        timeline.current.kill()
      }
    }
  }, [ref, duration, ease, delay, onComplete])
  
  return timeline.current
}

export function useFloatAnimation(ref, options = {}) {
  const {
    amplitude = 0.5,
    frequency = 1,
  } = options
  
  useEffect(() => {
    if (!ref.current) return
    
    const animation = gsap.to(ref.current.position, {
      y: `+=${amplitude}`,
      duration: frequency,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
    
    return () => {
      animation.kill()
    }
  }, [ref, amplitude, frequency])
}

export function usePulseAnimation(ref, options = {}) {
  const {
    scale = 1.1,
    duration = 1,
  } = options
  
  useEffect(() => {
    if (!ref.current) return
    
    const animation = gsap.to(ref.current.scale, {
      x: scale,
      y: scale,
      z: scale,
      duration,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
    
    return () => {
      animation.kill()
    }
  }, [ref, scale, duration])
}
