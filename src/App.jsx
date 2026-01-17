import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import AboutUs from './sections/home/AboutUs'
import Rooms from './sections/home/Rooms'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Home/>
    <AboutUs/>
    <Rooms/>
    </>
  )
}

export default App
