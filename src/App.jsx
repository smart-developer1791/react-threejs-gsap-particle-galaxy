import { Suspense } from 'react'
import { Leva } from 'leva'
import Scene from './components/Scene'
import Overlay from './components/Overlay'
import Loader from './components/Loader'

function App() {
  return (
    <div className="relative w-full h-full bg-galaxy-dark">
      {/* Leva Controls Panel */}
      <Leva 
        collapsed={false}
        oneLineLabels={false}
        flat={false}
        theme={{
          sizes: {
            rootWidth: '320px',
            controlWidth: '160px',
          },
        }}
      />
      
      {/* 3D Scene */}
      <Suspense fallback={<Loader />}>
        <Scene />
      </Suspense>
      
      {/* UI Overlay */}
      <Overlay />
    </div>
  )
}

export default App
