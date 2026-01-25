import React from 'react'
import './navbar.css'
import Button from './Button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const Navbar = () => {

    return (
        <nav className='h-[18vh] w-[100%] layout-no-tb ~py-[8px]/[16px] box-border fixed'>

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
                        <p className='active'>Home</p>
                        <p className='non-active'>About Us</p>
                        <p className='non-active'>Rooms</p>
                        <p className='non-active'>Testimonials</p>
                        <p className='non-active'>Socials</p>
                    </div>

                    <button className={`~p-[4px]/[16px] para-small bg-primary_white !text-primary_black bg-blend-differencefont-normal inline w-fit`} id='contact_btn'>Contact Us</button>
                </div>

            </div>
        </nav >
    )
};
export default Navbar