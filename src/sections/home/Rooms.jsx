import React, { useEffect, useRef, useState } from 'react'
import Button from '../../components/Button'

import { Navigation, Pagination, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './rooms.css'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';


const EachRoom = ({ image }) => {

    return (
        <SwiperSlide className='each_img h-[60%] relative'>
            <div className='w-full h-full' >
                <img src="/siklesh_1.jpg" alt="" className='object-cover w-full h-full' />
            </div>


            <div className='h-full w-full absolute inset-0 bg-slate-600/40'>
            </div>

        </SwiperSlide>
    )
}


const RoomDetails = ({ roomName, price }) => {
    return (
        <div className='flex flex-col'>
            <p className='capitalize mini-header !text-primary_white'>{roomName}</p>
            <div className='flex items-end text-primary_white'>
                <p className='para'>{price}/</p>
                <p>day</p>
            </div>
        </div>
    )
}
const Rooms = () => {

    const rooms = [
        {
            slide: 1,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },
        {
            slide: 2,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },

        {
            slide: 3,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },

    ]

    const roomRef = useRef()

    useGSAP(() => {

        let headerSplit = SplitText.create('.hero_header', {
            type: 'chars',
            mask: 'chars'
        })

        let descSplit = SplitText.create('.description', {
            type: 'chars',
            mask: 'chars'
        })
        gsap.from(headerSplit.chars, {
            scrollTrigger: {
                trigger: roomRef.current,
                start: "top 2%",
                end: "bottom 40%",
                scrub: true,
                pin: true
            },
            yPercent: 100,
            stagger: 0.2,
            ease: "power1.out"
        });

        gsap.from(descSplit.chars, {
            scrollTrigger: {
                trigger: roomRef.current,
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
                trigger: roomRef.current,
                start: "top -1%",
                toggleActions: "play pause resume reverse"
            },
            autoAlpha: 0,
            yPercent:30,
            // stagger: 0.04,
            duration: 0.5,
            ease: 'power1.out'
        });

    }, { scope: roomRef })



    return (
        <section className='lg:h-[160vmin] sm:h-[80vh] h-[80vh] bg-gradient-to-b from-secondary_blue 
        from-[40%] to-primary_white to-[100%] ~pb-[24px]/[80px] relative overflow-hidden 
        layout-no-lr flex flex-col'
        id='rooms'
            ref={roomRef}
        >

            <div className='h-fit layout-no-tb'>
                <div className='w-[100%] text-center'>
                    <h2 className='text-primary_white hero_header !uppercase'>Rooms.</h2>
                    <p className='para text-end text-primary_white sm:w-[70%] description'>find <span className='text-accent_yellow'>rooms</span> suitable for your stay.</p>
                </div>

                <div className='w-[100%] h-[100%] content'>

                    {/* yellow line */}
                    <div className='h-[75%] border-accent_yellow border-solid border-[1px] absolute w-[80%] -translate-x-[50%] z-0'></div>


                    <div className='flex justify-between ~py-[16px]/[32px]'>
                        <RoomDetails roomName={'Double Bed'} price={2000} />

                        <div className='flex gap-small w-fit'>
                            <div className='w-[50%]'>
                                <i className="fa-solid fa-arrow-left mini-header text-primary_white cursor-pointer swiper-button-prev-custom"
                                ></i>
                            </div>
                            <div className='w-[50%]'>
                                <i className="fa-solid fa-arrow-right  w-[100%] mini-header text-primary_white cursor-pointer swiper-button-next-custom"
                                ></i>
                            </div>
                        </div>

                    </div>

                </div>
            </div>


            {/* room slider */}
            <div className=' w-[100%] flex items-center relative h-full content'>
                <Swiper
                    className='rooms h-full w-full'
                    modules={[Navigation, Pagination, A11y]}
                    spaceBetween={5}
                    slidesPerView={1}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}


                    initialSlide={0}
                    // pagination={{ clickable: true }}
                    slidesOffsetBefore={30}
                    slidesOffsetAfter={80}
                    onSwiper={(swiper) => console.log(swiper)}
                    onSlideChange={() => console.log('slide change')}

                    breakpoints={{
                        640: {
                            slidesPerView: 1.2,
                            spaceBetween: 10,
                            slidesOffsetBefore: 80,
                            slidesOffsetAfter: 160
                        }
                    }}
                >

                    <SwiperSlide className='h-full'>
                        <div className='h-[100%] w-full relative'>
                            <img src="/siklesh_1.jpg" alt="" className='h-[100%] w-full object-cover absolute inset-0' />
                            <div className='absolute inset-0 flex justify-end items-end ~p-[12px]/[24px] button-container'>
                                <Button color={'primary'} text={'Book Now'} />
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className='h-full'>
                        <div className='h-[100%] w-full relative'>
                            <img src="/siklesh_1.jpg" alt="" className='h-[100%] w-full object-cover absolute inset-0' />
                            <div className='absolute inset-0 flex justify-end items-end ~p-[12px]/[24px] button-container'>
                                <Button color={'primary'} text={'Book Now'} />
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className='h-full'>
                        <div className='h-[100%] w-full relative'>
                            <img src="/siklesh_1.jpg" alt="" className='h-[100%] w-full object-cover absolute inset-0' />
                            <div className='absolute inset-0 flex justify-end items-end ~p-[12px]/[24px] button-container'>
                                <Button color={'primary'} text={'Book Now'} />
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>

            </div>


        </section >
    )
}

export default Rooms