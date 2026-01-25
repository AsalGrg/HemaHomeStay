import React, { useEffect, useRef } from 'react'
import Button from '../../components/Button'
import 'swiper/css';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import gsap from 'gsap';
import CSSRulePlugin from 'gsap/CSSRulePlugin';

const HeroVideo = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            // Attempt to play the video
            videoRef.current.play().catch(error => {
                console.log("Autoplay prevented:", error);
            });
        }
    }, []);

    return (
        <div className='absolute inset-0 h-[100%] w-[100%]'>
            <div className='w-100 h-100 bg-secondary_blue absolute inset-0 z-0'></div>
            <video 
                ref={videoRef}
                src="/hero-video.mp4" 
                muted 
                autoPlay 
                loop 
                playsInline
                preload="auto"
                className='w-[100%] h-[100%] object-cover opacity-[78%] brightness-95 contrast bg-secondary_blue z-10'
            />
        </div>
    )
}



const HeroSection = () => {

    const textContainer = useRef(null);
    const paraText = useRef(null);
    useGSAP(() => {
        let splitTextHeading = SplitText.create(textContainer.current, {
            type: 'chars',
            mask: 'chars'
        })

        let splitTextPara = SplitText.create(paraText.current, {
            type: "chars"
        })

        let beforeEls = CSSRulePlugin.getRule(".icon_letter::after");
        console.log(beforeEls)
        gsap.timeline({
            scrollTrigger: {
                trigger: '#hero-section',
                start: 'top 10%',
                end: "bottom 0%"
            }
        })
            .from(splitTextHeading.chars, {
                y: 200,
                stagger: 0.08,
                duration: '0.8',
                ease: 'power1.out',
                rotate: '20'
            })
            .from(splitTextPara.chars, {
                autoAlpha: 0,
                stagger: 0.04,
                duration: '0.5',
                ease: 'power1.out'
            }, "<1.2")
            .from(beforeEls, {
                opacity: 0,
                scale: 0,
                stagger: 0.04,
                duration: '0.5',
                ease: 'power1.out'
            }, "<1.2")
    })
    return (
        <section className='hero_layout sm:h-[100vh] h-[100vh] bg-secondary_blue flex justify-center items-center relative '
            id='hero-section'
        >
            
            <HeroVideo />
            <div className='z-10 flex flex-col ~gap-[16px]/[32px] sm:w-[50%] justify-center items-center w-[100%]'>
                <h1 className='hero_header text-center' ref={textContainer}>
                    <span className='text-primary_blue italic x-0'>Hema</span><br />
                    <span className="relative 
                        icon_letter
                        after:content-['']
                        after:inset-0
                        after:translate-y-[-10%]
                        after:translate-x-[-5%]
                        after:z-[10]
                        after:bg-[url('/home_icon.svg')]
                        after:absolute
                        after:w-full
                        after:bg-no-repeat
                        after:aspect-square
                        after:bg-cover
                        after: top-0
                        ">
                        H</span><span>ome</span>
                    <span className="~ml-[5px]/[24px]
                        icon_letter
                        relative
                        after:content-['']
                        after:absolute
                        after:top-[20%]
                        after:rotate-12
                        after:left-[100%]
                        after:bg-[url('/Coffee.svg')]
                        after:text-white
                        after:w-[50%]
                        after:aspect-square
                        after:bg-contain
                        "> Stay</span>
                </h1>

                <div className='flex flex-col gap-big items-center w-[100%]'>
                    <p className='para text-white text-end w-[100%]' ref={paraText}>A home away from home.</p>
                    <a href='#rooms'><Button color='primary' text={"Book Now"} /></a>
                </div>
            </div>

        </section >
    )
}
export default HeroSection