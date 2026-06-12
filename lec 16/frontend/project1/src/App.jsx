import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Checker from './pages/Checker'
import Fact from "./pages/Fact"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Fact/>
    </>
  )
}

export default App
