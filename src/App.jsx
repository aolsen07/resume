import { useState } from 'react'
import './App.css'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'


function Resume() {
  return ( 
    <mesh>
      <boxGeometry />
      <meshStandardMaterial />
    </mesh>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Canvas>
        <perspectiveCamera />
        <OrbitControls />

        <Resume />
      </Canvas>
    </>
  )
}

export default App
