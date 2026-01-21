import React from 'react'
import Button from '../../components/Button'

function ContactForm() {
    return (
        <form className='para'>
            <div className='w-full flex flex-col ~gap-[8px]/[16px] items-center font-lato'>
                <div className='w-[100%] rounded-md'>
                    <label htmlFor="name" className='text-primary_white'>Your Name</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <input type="text" id="name" placeholder='Eg. John Doe' required className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white' />
                    </div>
                </div>

                <div className='w-[100%] rounded-md'>
                    <label htmlFor="email" className='text-primary_white'>Your Email</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <input type="email" id="email" required placeholder='Eg. johndoe@gmail.com' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white' />
                    </div>
                </div>

                <div className='w-[100%] rounded-md'>
                    <label htmlFor="name" className='text-primary_white'>Select Reason</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <select type="text" id="name" placeholder='Eg. John Doe' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white'>
                            <option value="" selected disabled>Select</option>
                            <option value="Room Booking">Room Booking</option>
                            <option value="Inquiry">Inquiry</option>
                            <option value="Others" >Others</option>
                        </select>
                    </div>
                </div>


                <div className='w-[100%] rounded-md'>
                    <label htmlFor="email" className='text-primary_white'>Your message to us</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <textarea id="message" placeholder='Say Something...' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white' />
                    </div>
                </div>

                <button className='bg-accent_yellow ~py-[8px]/[16px] ~px-[24px]/[36px] para font-bold text-primary_white' type='submit'>Submit</button>
            </div>
        </form>
    )
}

function OurContacts() {
    return (
        <div className='w-fit flex flex-col ~gap-[16px]/[24px]'>
            <div className='flex gap-4'>
                <i class="fa-solid fa-location-dot text-accent_yellow ~text-[32px]/[40px]"></i>
                <p>Siklesh, Kaski <br /> Near Macchapuchre Bank Ltd.</p>
            </div>

            <div className='flex gap-4'>
                <i class="fa-solid fa-at text-accent_yellow ~text-[32px]/[40px]"></i>
                <p>hemahomestay@gmail.com</p>
            </div>

            <div className='flex gap-4'>
                <i class="fa-solid fa-phone text-accent_yellow ~text-[32px]/[40px]"></i>
                <p>+977 980662881</p>
            </div>
        </div>
    )
}

const ContactUs = () => {
    return (
        <section className='layout bg-secondary_blue flex flex-col gap-big'>
            <div className='w-[100%] text-center flex flex-col gap-small'>
                <h2 className='!text-primary_white hero_header text-center !uppercase'>Contact Us.</h2>
                <p className='para text-end text-primary_white sm:w-[80%]'>get touch in with us for <span className='text-accent_yellow'>bookings</span> or any <span className='text-accent_yellow'>inquiries</span> </p>
            </div>

            <div className='flex max-sm:flex-col max-sm:gap-big gap-small'>

                <div className='w-[100%] md:w-[50%]'>
                    <ContactForm />
                </div>

                <div className='w-[100%] md:w-[50%] flex flex-col gap-small justify-center sm:items-center para text-primary_white'>
                    <OurContacts/>
                </div>
            </div>

        </section>
    )
}

export default ContactUs