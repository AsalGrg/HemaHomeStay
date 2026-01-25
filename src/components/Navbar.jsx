import React, { useState } from 'react'
import './navbar.css'
import Button from './Button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const Navbar = () => {
    const [activeElement, setactiveElement] = useState("#home_link")

    function handleActiveClass(e) {

        let activeTarget = document.querySelector(activeElement)
        let clickedTarget = e.currentTarget;


        console.log(clickedTarget)
        if (clickedTarget === activeTarget) { return }

        let activePTag = activeTarget.querySelector("p")
        activePTag.classList.remove('active')
        activePTag.classList.add('non-active')

        let nowActivePTag = clickedTarget.querySelector("p")
        nowActivePTag.classList.add('active')
        nowActivePTag.classList.remove('non-active')
        setactiveElement("#", clickedTarget.id)
    }

    return (
        <nav className='h-[18vh] w-[100%] layout-no-tb ~py-[8px]/[16px] box-border fixed'>


            <div className="w-[20%] h-full justify-start flex md:hidden">
                <img
                    src="/hema_logo.svg"
                    alt="Hema Home Stay Logo"
                    className="w-full h-full object-contain"
                />
            </div>


            {/* dekstop nav */}
            <div className='w-100 justify-between items-center bg-transparent hidden lg:flex h-[100%]'>
                <div className="w-[10%] h-full flex justify-start">
                    <img
                        src="/hema_logo.svg"
                        alt="Hema Home Stay Logo"
                        className="w-full h-full object-contain"
                    />
                </div>

                <div className='flex gap-small'>

                    <div className='flex gap-4 ~p-[4px]/[16px] para-small bg-gradient-to-b from-[#003459]/30 
        from-[80%] to-slate-400/40 to-[100%] backdrop-blur-sm rounded-lg justify-center'>
                        <a href='#hero-section' id='home_link' onClick={handleActiveClass}><p className='active cursor-pointer'>Home</p></a>
                        <a href='#about_us' onClick={handleActiveClass} id='about_link'><p className='non-active cursor-pointer'>About Us</p></a>
                        <a href='#rooms' onClick={handleActiveClass} id='rooms_link'><p className='non-active cursor-pointer'>Rooms</p></a>
                        <a href='#testimonials' onClick={handleActiveClass} id='testimonails_link'><p className='non-active cursor-pointer'>Testimonials</p></a>
                        <a href='#follow_us' onClick={handleActiveClass} id='social_link'><p className='non-active cursor-pointer'>Socials</p></a>
                    </div>

                    <a href='#contact_us'>
                        <button className={`~p-[4px]/[16px] para-small bg-primary_white !text-primary_black bg-blend-differencefont-normal inline w-fit`} id='contact_btn'>Contact Us</button>
                    </a>
                </div>

            </div>
        </nav >
    )
};
export default Navbar