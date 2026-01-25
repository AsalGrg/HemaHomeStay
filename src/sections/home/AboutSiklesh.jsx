import React, { useRef } from 'react'
import Button from '../../components/Button'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import gsap from 'gsap'

const AboutSiklesh = () => {

    const aboutRef = useRef()

    useGSAP(() => {

        let headerSplit = SplitText.create('h2', {
            type: "chars",
            mask: "chars",
            charsClass: "text_gradient"
        })

        gsap.from(headerSplit.chars, {
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 5%",
                end: "bottom 40%",
                scrub: true,
                pin: true
            },
            yPercent: 100,
            stagger: 0.2,
            ease: "power1.out"
        });


        gsap.from('img', {
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 5%",
                end: "bottom 50%",
                scrub: true
            },
            scale: 0.6,
            autoAlpha: 0,
            ease: "power1.out"
        });

        gsap.from('.content', {
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top -5%",
                toggleActions: "play pause resume reverse"
            },
            autoAlpha: 0,
            yPercent: 30,
            stagger: 0.04,
            duration: '0.5',
            ease: 'power1.out'
        });

    }, { scope: aboutRef })
    return (
        <section className='layout bg-secondary_blue min-h-[60vh] lg:min-h-[120vh] relative flex items-center justify-center md:justify-end'
            ref={aboutRef}
        >

            <div className='absolute h-[75%] w-[90%] top-[50%] translate-y-[-50%]'>
                <div className='w-full h-full'>
                    <img src="/sikles-village.jpg" alt="" className='w-full object-cover h-full object-center opacity-[90%] brightness-80' />
                </div>


                <div className='absolute text-center top-0 -translate-y-[50%] w-full '>
                    <h2 className='big_header'>Sikles</h2>
                </div>

                <div className='absolute w-full flex items-end justify-center translate-y-[50%] bottom-0 h-fit content'>
                    <Button color={'primary'} text={"View More"} />
                </div>
            </div>
            <div className=' w-[80%] md:w-[32%] z-10 mix-blend-lighten bg-secondary_blue md:mr-3 ~rounded-[4px]/[8px] ~p-[4px]/[16px] relative
                before:absolute before:content-[""] 
                before:bg-[url("/arrow.svg")] before:bg-contain 
                before:bg-right before:bg-no-repeat before:w-[60%] 
                before:h-[60%] before:left-[-61%] before:top-[50%] 
                before:translate-y-[-50%] para-container
                content
                '
            >
                <p className='param text-primary_white'>located in the traditional Gurung village of Siklesh, our family-operated homestay has been serving international guests for over a decade. We specialize in providing authentic cultural experiences and genuine hospitality in the heart of the Annapurna region.</p>
            </div>


        </section>
    )
}

export default AboutSiklesh