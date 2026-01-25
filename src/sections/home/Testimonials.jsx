import React, { useRef } from 'react'
import { Navigation, Pagination, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './testimonials.css'
import Button from '../../components/Button';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Testimonials = () => {

    const testimonialsRef = useRef()

    useGSAP(() => {

        let headerSplit = SplitText.create('.hero_header', {
            type: "chars",
            mask: "chars"
        })

        let descSplit = SplitText.create('.description', {
            type: "chars",
            mask: "chars"
        })

        gsap.from(headerSplit.chars, {
            scrollTrigger: {
                trigger: testimonialsRef.current,
                start: "top 2%",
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
                trigger: testimonialsRef.current,
                start: "top 2%",
                toggleActions: "play pause resume reset"
            },
            autoAlpha: 0,
            stagger: 0.04,
            duration: '0.5',
            ease: 'power1.out'
        });

        gsap.from('.content', {
            scrollTrigger: {
                trigger: testimonialsRef.current,
                start: "top -5%",
                toggleActions: "play pause resume reverse"
            },
            autoAlpha: 0,
            yPercent: 30,
            // stagger: 0.04,
            duration: '0.5',
            ease: 'power1.out'
        });

    }, { scope: testimonialsRef })
    return (
        <section className='flex flex-col gap-small ~pb-[24px]/[80px] w-full h-full' ref={testimonialsRef} id='testimonials'>

            <div className='layout flex flex-col gap-big !pb-0'>
                {/* heading */}
                <div className='w-[100%] text-center'>
                    <h2 className='!text-secondary_blue hero_header !uppercase'>Testimonials.</h2>
                    <p className='para text-end text-primary_black sm:w-[80%] description'>let's see what our <span className='text-secondary_blue'>guests</span> have to say.</p>
                </div>

                {/* slider buttons */}
                <div className='w-full flex justify-end content'>
                    <div className='flex gap-small w-fit justify-end bg-red'>
                        <div className='w-[50%] swiper-button-prev-custom'>
                            <i className="fa-solid fa-arrow-left mini-header text-primary_black cursor-pointer "
                            ></i>
                        </div>
                        <div className='w-[50%] swiper-button-next-custom'>
                            <i className="fa-solid fa-arrow-right  w-[100%] mini-header text-primary_black cursor-pointer "
                            ></i>
                        </div>
                    </div>
                </div>
            </div>



            <div className='relative flex flex-col gap-big items-center max-md:min-h-[50vmax] content'>
                {/* testimonials slider */}
                <div className='w-full h-full'>
                    <Swiper
                        className='testimonials h-full'
                        // install Swiper modules
                        modules={[Navigation, Pagination, A11y]}
                        spaceBetween={20}
                        slidesPerView={1.5}
                        centeredSlides
                        navigation={{
                            nextEl: '.swiper-button-next-custom',
                            prevEl: '.swiper-button-prev-custom',
                        }}
                        initialSlide={1}
                        // pagination={{ clickable: true }}
                        onSwiper={(swiper) => console.log(swiper)}
                        onSlideChange={() => console.log('slide change')}
                        breakpoints={{
                            640: {
                                slidesPerView: 2.5,
                                spaceBetween: 20,
                            },

                            800: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },


                            1400: {
                                slidesPerView: 3.5,
                                spaceBetween: 30,
                            }
                        }}
                    >
                        <SwiperSlide><SliderDetails /></SwiperSlide>
                        <SwiperSlide><SliderDetails /></SwiperSlide>
                        <SwiperSlide><SliderDetails /></SwiperSlide>
                    </Swiper>
                </div>

                <Button text={"Write Us a Review"} />
            </div>
        </section >
    )
}

function SliderDetails() {
    return (
        <article className='h-full ~p-[16px]/[24px] flex justify-between flex-col'>
            <p className='para'>Chris installed a new generator that replaced a 30 year old one and rewired our house for a heat pump installation that will replace oil furnace. Would highly recommend for generator and heat pump wiring.
            </p>

            {/* user details */}

            <div className='h-1 border-b-2 border-b-[#77777]'></div>
            <div className='flex justify-between'>
                <div className='flex gap-2'>
                    <img src="siklesh_1.jpg" alt="" className='w-[25%] sm:w-[18%] rounded-full aspect-square' />
                    <div className='flex flex-col justify-center'>
                        <p className='para-small font-bold'>Asal Gurung</p>
                        <p className='para-small text-[#777777]'>Visitor</p>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default Testimonials