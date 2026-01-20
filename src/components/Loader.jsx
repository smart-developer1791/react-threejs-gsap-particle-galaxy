const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-galaxy-dark">
      <div className="text-center">
        {/* Animated Galaxy Loader */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping" />
          
          {/* Middle ring */}
          <div className="absolute inset-4 rounded-full border-2 border-pink-500/40 animate-pulse" />
          
          {/* Inner core */}
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 animate-pulse" />
          
          {/* Particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-white"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 45}deg) translateX(50px)`,
                animation: `pulse 1.5s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </div>
        
        {/* Loading text */}
        <h2 className="text-2xl font-bold gradient-text mb-2">
          Generating Galaxy
        </h2>
        <p className="text-gray-400 font-mono text-sm">
          Initializing particles...
        </p>
      </div>
    </div>
  )
}

export default Loader
