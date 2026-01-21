import React from 'react'
import Button from '../../components/Button'

const AboutSiklesh = () => {
    return (
        <section className='layout bg-secondary_blue min-h-[60vh] sm:min-h-[120vh] relative flex items-center justify-center md:justify-end'>

            <div className='absolute h-[75%] w-[90%] top-[50%] translate-y-[-50%]'>
                <div className='w-full h-full'>
                    <img src="/sikles-village.jpg" alt="" className='w-full object-cover h-full object-center opacity-[90%] brightness-80' />
                </div>


                <div className='absolute text-center top-0 -translate-y-[60%] w-full'>
                    <h2 className='big_header bg-clip-text text-transparent bg-gradient-to-b from-primary_white from-[40%] to-secondary_blue/20 to-[100%]'>Siklesh</h2>
                </div>

                <div className='absolute w-full flex items-end justify-center translate-y-[50%] bottom-0 h-fit'>
                    <Button color={'primary'} text={"View More"}/>
                </div>
            </div>
            <div className=' w-[80%] md:w-[32%] z-10 bg-secondary_blue/30 md:mr-3 ~rounded-[4px]/[8px] ~p-[4px]/[16px] relative
                before:absolute before:content-[""] 
                before:bg-[url("/arrow.svg")] before:bg-contain 
                before:bg-right before:bg-no-repeat before:w-[60%] 
                before:h-[60%] before:left-[-61%] before:top-[50%] 
                before:translate-y-[-50%]'
            >
                <p className='param text-primary_white'>located in the traditional Gurung village of Siklesh, our family-operated homestay has been serving international guests for over a decade. We specialize in providing authentic cultural experiences and genuine hospitality in the heart of the Annapurna region.</p>
            </div>


        </section>
    )
}

export default AboutSiklesh