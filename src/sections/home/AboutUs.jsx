import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText';
import React, { forwardRef, useRef } from 'react'

const PhotoGrid = forwardRef((ref) => {
    useGSAP(() => {
        gsap.from('img', {
            scrollTrigger: {
                trigger: ref.current,  // Use ref.current instead of '#about_us'
                start: 'top 80%',
                end: "bottom 20%",
                toggleActions: 'play none none reverse',
            },
            scale: 0.9,
            autoAlpha: 0,
            opacity: 0,
            stagger: {
                each:0.1,
                from:'center'
            },
            duration: 0.5,
            ease: 'power1.out',

        });
    }, { scope: ref });

    return (
        <div className='w-[100%] lg:w-[45%] lg:h-[100vh] sm:50vmin h-[50vh] flex ~gap-[8px]/[16px] relative' ref={ref}>
            <img src="/siklesh_5.jpg" alt="" className='w-[54%] h-[38%] object-cover rounded-lg absolute bottom-0 -left-[5%]' />
            <div className='w-[50%] h-full flex flex-col ~gap-[8px]/[16px]'>
                <img src="/siklesh_2.jpg" alt="" className='w-[100%] h-[60%] object-cover rounded-lg' />
            </div>
            <div className='w-[50%] h-full flex items-center'>
                <img src="/siklesh_4.jpg" alt="" className='w-[100%] h-[60%] object-cover rounded-lg' />
            </div>
        </div>
    )
});

const Services = () => {

    return (
        <div className='w-[100%] flex flex-col gap-small' id='services_container'>

            <EachList Odd={true} BulletPoints={['Clean, comfortable rooms featuring traditional local design.',
                'Authentic Nepali and Gurung cuisine prepared with fresh, local ingredients.',
                "Personalized service tailored to each guest's needs."]}
                Number={1} Title={'Accomodation & Dining'} img={"/accomodation_sign.svg"}
            />


            <EachList Odd={false} BulletPoints={['Clean, comfortable rooms featuring traditional local design.',
                'Authentic Nepali and Gurung cuisine prepared with fresh, local ingredients.',
                "Personalized service tailored to each guest's needs."]}
                Number={2} Title={'Accomodation & Dining'} img={"/accomodation_sign.svg"}
            />
        </div>
    );
};


const EachList = ({ Odd, Title, BulletPoints, img, Number }) => {

    function image() {
        return (
            <img src={img} alt="" className='~w-[96px]/[160px] aspect-square hidden sm:block' />

        )
    }

    function showNumber() {
        return (
            <div className='w-[20%]'>
                <h3 className='hero_header !text-transparent bg-gradient-to-b bg-clip-text from-accent_pink to-primary_white number'>{Number}.</h3>
            </div>
        )

    }
    return (
        <div className={`each_list lg:w-[65%] w-[100%] flex items-center ${Odd ? 'self-start' : 'self-end'}`}>
            <div className='flex w-[100%] items-center'>
                {!Odd ? showNumber() : null}
                <div className='flex'>
                    {Odd ? image() : null}
                    <div className='flex flex-col sm:w-[70%] w-[100%]'>
                        <h3 className='para font-bold'>{Title}</h3>
                        <div className='pl-4'>
                            {BulletPoints.map((each, index) => (
                                <p
                                    key={index}
                                    className="relative before:content-['➤'] before:text-secondary_blue before:mr-2 para-small"
                                >
                                    {each}
                                </p>
                            ))}
                        </div>
                    </div>
                    {!Odd ? image() : null}
                </div>
                {Odd ? showNumber() : null}
            </div>
        </div>

    )
}

const AboutUs = () => {

    const photoContainer = useRef(null);
    useGSAP(() => {
        gsap.fromTo('.offer_sign', {
            yPercent: 10,
        },
            {
                yPercent: -10,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
            })
    })
    return (
        <section className='layout flex flex-col gap-big' id='about_us'>
            <div className='flex flex-col lg:flex-row gap-small justify-between'>
                <PhotoGrid ref={photoContainer} />
                <div className='w-[100%] lg:w-[50%] flex flex-col gap-big justify-center'>
                    <p className='para'><span className='mini-header text-secondary_blue'>L</span>ocated in the traditional Gurung village of Siklesh, our family-operated homestay has been serving international guests for over a decade. We specialize in providing authentic cultural experiences and genuine hospitality in the heart of the Annapurna region.</p>
                    <div className='w-[100%]'>
                        <h2 className='mini-header uppercase text-secondary_blue'>Our Commitment</h2>
                        <p className='para'>At Siklesh Homestay, we deliver quality accommodation, exceptional local cuisine, and meaningful cultural exchange. Our guests consistently return for our warm hospitality and the genuine connections formed during their stay.</p>
                    </div>
                </div>
            </div>

            <div className='flex flex-col gap-small'>
                <div className='flex items-center justify-center uppercase text-secondary_blue'>
                    <h2 className="mini-header relative 
                ">What we offer</h2>
                    <img src="/offer_sign.svg" alt="" className='~w-[56px]/[96px] aspect-square offer_sign' />
                </div>
                <Services />
            </div>
        </section>
    )
}

export default AboutUs