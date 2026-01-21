import React from 'react'

const FollowUs = () => {
    return (
        <section className='layout flex flex-col gap-big'>
            <div className='w-[100%] text-center flex flex-col gap-small'>
                <h2 className='!text-secondary_blue hero_header text-center !uppercase'>Follow Our <br /><span className='text-primary_black'>Journey.</span></h2>
                <p className='para text-end text-primary_black sm:w-[80%]'>Follow us on <span className='text-secondary_blue'>instagram</span> to keep up with our latest posts.</p>
            </div>

            <div className='sm:h-[80vh] w-[100%]'>
                <img src="/insta_demo-compressed.jpg" alt="" className='w-full h-full object-contain'/>
            </div>
        </section>
    )
}

export default FollowUs