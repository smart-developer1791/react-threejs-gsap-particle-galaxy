import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

// Регистрируем плагин
gsap.registerPlugin(useGSAP)

function Overlay() {
  const [isVisible, setIsVisible] = useState(true)
  const [stats, setStats] = useState({ fps: 0, time: 0 })
  const containerRef = useRef(null)
  const introRef = useRef(null)
  
  // FPS counter
  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()
    let startTime = Date.now()
    let animationId
    
    const measureFPS = () => {
      frameCount++
      const currentTime = performance.now()
      
      if (currentTime - lastTime >= 1000) {
        setStats({
          fps: frameCount,
          time: Math.floor((Date.now() - startTime) / 1000)
        })
        frameCount = 0
        lastTime = currentTime
      }
      
      animationId = requestAnimationFrame(measureFPS)
    }
    
    animationId = requestAnimationFrame(measureFPS)
    return () => cancelAnimationFrame(animationId)
  }, [])
  
  // GSAP анимации с правильной очисткой
  useGSAP(() => {
    // Animate overlay elements
    gsap.from('.overlay-element', {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.5,
    })
  }, { scope: containerRef })
  
  // Hide intro after delay
  useGSAP(() => {
    if (!introRef.current) return
    
    const timer = gsap.delayedCall(5, () => {
      gsap.to(introRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        onComplete: () => setIsVisible(false)
      })
    })
    
    return () => timer.kill()
  }, { scope: introRef, dependencies: [] })
  
  return (
    <div ref={containerRef}>
      {/* Top left - Logo/Title */}
      <div className="overlay-element fixed top-6 left-6 z-10">
        <div className="glass-panel px-5 py-3">
          <h1 className="text-xl font-bold gradient-text font-mono">
            PARTICLE GALAXY
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Interactive 3D Experience
          </p>
        </div>
      </div>
      
      {/* Stats panel */}
      <div className="overlay-element fixed top-6 left-1/2 -translate-x-1/2 z-10">
        <div className="glass-panel px-4 py-2 flex items-center gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-green-400 font-mono">
              {stats.fps}
            </div>
            <div className="text-[10px] text-gray-500 uppercase">FPS</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-lg font-bold text-purple-400 font-mono">
              15K
            </div>
            <div className="text-[10px] text-gray-500 uppercase">Particles</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-lg font-bold text-pink-400 font-mono">
              {stats.time}s
            </div>
            <div className="text-[10px] text-gray-500 uppercase">Uptime</div>
          </div>
        </div>
      </div>
      
      {/* Bottom left - Controls hint */}
      <div className="overlay-element fixed bottom-6 left-6 z-10">
        <div className="glass-panel px-4 py-3 space-y-2">
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">
              Drag
            </kbd>
            <span>Rotate view</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">
              Scroll
            </kbd>
            <span>Zoom in/out</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">
              Move
            </kbd>
            <span>Camera follows</span>
          </div>
        </div>
      </div>
      
      {/* Bottom right - Tech stack */}
      <div className="overlay-element fixed bottom-6 right-6 z-10">
        <div className="glass-panel px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-[#61DAFB] flex items-center justify-center text-[10px] font-bold text-black">
                R
              </div>
              <div className="w-6 h-6 rounded-full bg-black border border-white/20 flex items-center justify-center text-[10px] font-bold">
                3
              </div>
              <div className="w-6 h-6 rounded-full bg-[#88CE02] flex items-center justify-center text-[10px] font-bold text-black">
                G
              </div>
            </div>
            <span className="text-xs text-gray-400 font-mono">
              React + Three.js + GSAP
            </span>
          </div>
        </div>
      </div>
      
      {/* Center - Intro panel (auto-hide) */}
      {isVisible && (
        <div 
          ref={introRef}
          className="intro-panel fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
        >
          <div className="glass-panel px-8 py-6 text-center max-w-md mx-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse-slow">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-14 9V3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 glow-text">
              Welcome to the Galaxy
            </h2>
            <p className="text-gray-400 text-sm">
              Move your mouse to explore. Use the control panel to customize the galaxy parameters.
            </p>
            <div className="mt-4 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{animationDelay: '0ms'}} />
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-bounce" style={{animationDelay: '150ms'}} />
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{animationDelay: '300ms'}} />
            </div>
          </div>
        </div>
      )}
      
      {/* Top right - GitHub link */}
      <div className="overlay-element fixed top-6 right-6 z-10">
        <a
          href="https://github.com/smart-developer1791/react-threejs-gsap-particle-galaxy"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-panel p-3 block hover:bg-white/10 transition-colors group"
        >
          <svg 
            className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </div>
  )
}

export default Overlay
