import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import { NavbarDemo } from './components/NavbarDemo'
import { BackgroundBeams } from './components/ui/background-beams'
import { BackgroundBeamsDemo } from './components/BackgroundBeamsDemo'

function App() {
  return (
    <>
    <div>
      <NavbarDemo />
      < BackgroundBeamsDemo />
    </div>
    </>
  )
}

export default App
