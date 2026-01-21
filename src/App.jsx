import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import AboutUs from './sections/home/AboutUs'
import Rooms from './sections/home/Rooms'
import Testimonials from './sections/home/Testimonials'
import AboutSiklesh from './sections/home/AboutSiklesh'
import FollowUs from './sections/home/FollowUs'
import ContactUs from './sections/home/ContactUs'
import Footer from './sections/home/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Home />
      <AboutUs />
      <Rooms />
      <Testimonials />
      <AboutSiklesh/>
      <FollowUs/>
      <ContactUs/>
      <Footer/>
    </>
  )
}

export default App
