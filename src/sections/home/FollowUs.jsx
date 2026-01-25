import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import React, { useRef } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const FollowUs = () => {

    const followUsRef = useRef(null)
    useGSAP(() => {

        let headerSplit = SplitText.create('.hero_header', {
            type: "chars",
            mask: "chars"
        })

        let descSplit = SplitText.create('.description', {
            type: "chars words",
            mask: "chars"
        })

        gsap.from(headerSplit.chars, {
            scrollTrigger: {
                trigger: followUsRef.current,
                start: "top 0%",
                end: "bottom 40%",
                scrub: true,
                pin: true
            },
            yPercent: 100,
            stagger: 0.2,
            ease: "power1.out"
        })
        gsap.from(descSplit.chars, {
            scrollTrigger: {
                trigger: followUsRef.current,
                start: "top 2%",
                toggleActions: "play pause resume reset"
            },
            autoAlpha: 0,
            stagger: 0.05,
            duration: '0.2',
            ease: 'power1.out'
        });

        gsap.from('.content', {
            scrollTrigger: {
                trigger: followUsRef.current,
                start: "top -5%",
                toggleActions: "play pause resume reverse"
            },
            autoAlpha: 0,
            yPercent: 30,
            stagger: 0.04,
            duration: '0.5',
            ease: 'power1.out'
        });

    }, { scope: followUsRef })


    return (
        <section className='layout flex flex-col gap-big items-center justify-center bg-primary_white minh-h-[90vh]:' id='follow_us' ref={followUsRef}
        >
            <div className='w-[100%] text-center flex flex-col gap-small'>
                <h2 className='!text-secondary_blue hero_header text-center !uppercase'>Follow Our <br /><span className='text-primary_black'>Journey.</span></h2>
                <p className='para text-end text-primary_black sm:w-[80%] description'>Follow us on <span className='text-secondary_blue'>instagram</span> to keep up with our latest posts.</p>
            </div>

            <div className='sm:h-[15vh] w-[100%] content flex md:w-[50%] gap-small items-center justify-center'>
                <EachSocialMedia src="/instagram.svg" target="https://www.instagram.com/sikles.hemahomestay/?hl=en" />
                <EachSocialMedia src="/facebook.svg" target="https://www.facebook.com/p/Sikles-Hema-Homestay-100078932164820/" />
                <EachSocialMedia src="/tiktok.svg" />
                <EachSocialMedia src="/google.svg" />
            </div>
        </section>
    )
}

function EachSocialMedia({ src, target="#" }) {
    return (
        <a href={target} target="_blank" rel="noopener noreferrer" className='content h-full'>
            <div className="rounded-lg bg-gradient-to-b from-primary_white from-[92%] shadow-md to-[100%] to-accent_pink/[20] backdrop-blur-xl flex items-center h-[100%] w-[100%] aspect-square cursor-pointer">
                <img src={src} alt="" className="h-full w-[100%]" />
            </div>
        </a>
    )
}

export default FollowUs