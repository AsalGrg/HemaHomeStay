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
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { CSSRulePlugin } from "gsap/CSSRulePlugin";
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Lenis from 'lenis'


function App() {

  gsap.registerPlugin(SplitText)
  gsap.registerPlugin(CSSRulePlugin);
  gsap.registerPlugin(ScrollTrigger)

  // Initialize Lenis
  const lenis = new Lenis({
    autoRaf: true,
  });

  // Listen for the scroll event and log the event data
  lenis.on('scroll', (e) => {
    console.log(e);
  });


  const [count, setCount] = useState(0)
  return (

    <>
      <header className='relative z-50'>
        <Navbar />
      </header>
      <main>
        <Home />
        <AboutUs />
        <Rooms />
        <Testimonials />
        <AboutSiklesh />
        <FollowUs />
        <ContactUs />
        <Footer />
      </main>
    </>

  )
}

export default App
