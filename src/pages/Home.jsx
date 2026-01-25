import React from 'react'
import HeroSection from '../sections/home/HeroSection'
import AboutUs from '../sections/home/AboutUs'
import Rooms from '../sections/home/Rooms'
import Testimonials from '../sections/home/Testimonials'
import AboutSiklesh from '../sections/home/AboutSiklesh'
import FollowUs from '../sections/home/FollowUs'
import ContactUs from '../sections/home/ContactUs'
import Footer from '../sections/home/Footer'
import Navbar from '../components/Navbar'
import { Helmet } from 'react-helmet'
const Home = () => {
    return (

        <>

            <Helmet>
                <link rel='canonical' href='http://mysite.com/example' />
            </Helmet>
            <header className='relative z-50'>
                <Navbar />
            </header>
            <main>
                <HeroSection />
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

export default Home