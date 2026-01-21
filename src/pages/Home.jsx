import React from 'react'
import Button from '../components/Button'
import 'swiper/css';

const HeroVideo = () => {
    return (
        <div className='absolute inset-0 h-[100%] w-[100%]'>
            <div className='w-100 h-100 bg-secondary_blue absolute inset-0 z-0'></div>
            <video src="/hero-video.mp4" muted autoPlay loop className='w-[100%] h-[100%] object-cover opacity-[78%] brightness-95 contrast bg-secondary_blue z-10'></video>
        </div>
    )
}



const Home = () => {
    return (
        <main className='~text-[60px]/[120px]'>
            <section className='hero_layout sm:h-[100vh] h-[50vh] bg-white flex justify-center items-center relative'>
                <HeroVideo />
                <div className='z-10 flex flex-col ~gap-[16px]/[32px] sm:w-[50%] justify-center items-center w-[100%]'>
                    <h1 className='hero_header text-center'>
                        <span className='text-primary_blue italic'>Hema</span><br />
                        <span className="relative before:content-[''] 
                        before:bg-[url('/home_icon.svg')]
                        before:absolute
                        before:w-full
                        before:-translate-y-[8%]
                        before:bg-no-repeat
                        before:aspect-square
                        before:bg-cover
                        before: top-0
                        ">
                            H</span><span>ome</span>
                        <span className="~ml-[5px]/[24px]
                        relative
                        after:content-['']
                        after:absolute
                        after:bg-[url('/Coffee.svg')]
                        after:w-[50%]
                        after:translate-y-[70%]
                        after:bottom-[50%]
                        after:aspect-square
                        after:bg-contain
                        "> Stay</span>
                    </h1>

                    <div className='flex flex-col gap-big items-center w-[100%]'>
                        <p className='para text-white text-end w-[100%]'>A home away from home.</p>
                        <Button color='primary'text={"Book Now"} />
                    </div>
                </div>

            </section>
        </main>
    )
}
export default Home