import React, { useState } from 'react'
import Button from '../../components/Button'
import emailjs from '@emailjs/browser';

function ContactForm() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [reason, setReason] = useState('')
    const [message, setMessage] = useState('')
    const [number, setNumber] = useState('')

    const [error, seterror] = useState('')
    const [success, setsuccess] = useState('')


    function validateForm() {
        // Check if any field is empty
        if (!email || !name || !reason || email === '' || name === '' || reason === '') {
            seterror('Please fill out all the inputs correctly');
            return false;
        }

        // Optional: Add email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            seterror('Please enter a valid email address');
            return false;
        }

        if(!number.length!==10){
            seterror('Please enter a valid email address');
            return false;
        }

        seterror(''); // Clear any previous errors
        return true;
    }

    function handleFormSubmit(e) {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }
        console.log("message")

        const now = new Date();
        const currentTime = now.toLocaleTimeString();

        emailjs.send("service_2u4ekan", "template_c6hnh6c", {
            title: 'Hotel Booking Message',
            time: currentTime,
            email: email,
            reason: reason,
            name: name,
            number:number,
            message: message
        }, { publicKey: 'oh8-Tb8hkxHVQR0Ub' })

            .then(() => {
                seterror('')
                setsuccess('Message sent successfully. We will get back to you soon!')
                resetStates();
            })
            .catch((e) => {
                console.log(e)
                seterror('Something went wrong. Please try again later!')
                setsuccess();
                resetStates();
            })
            ;

        function resetStates() {
            setEmail('')
            setMessage('')
            setName('')
            setReason('')
        }
    }


    return (
        <form className='para' onSubmit={handleFormSubmit}>

            {error && <p className='~p-[8px]/[16px] bg-red-600/50 rounded-lg text-primary_white mb-4 para'>{error}</p>}
            {success && <p className='~p-[8px]/[16px] bg-green-400/50 rounded-lg text-primary_white mb-4 para'>{success}</p>}
            <div className='w-full flex flex-col ~gap-[8px]/[16px] items-center font-lato'>
                <div className='w-[100%] rounded-md'>
                    <label htmlFor="name" className='text-primary_white'>Your Name</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <input type="text" id="name" placeholder='Eg. John Doe' required className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                </div>

                <div className='w-[100%] rounded-md'>
                    <label htmlFor="email" className='text-primary_white'>Your Phone number</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <input type="number" id="number" required placeholder='Eg. 9303000030' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white'
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                        />
                    </div>
                </div>

                <div className='w-[100%] rounded-md'>
                    <label htmlFor="email" className='text-primary_white'>Your Email</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <input type="email" id="email" required placeholder='Eg. johndoe@gmail.com' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>


                <div className='w-[100%] rounded-md'>
                    <label htmlFor="name" className='text-primary_white'>Select Reason</label>
                    <div className='w-full bg-primary_white rounded-md'>
                        <select type="text" id="name" placeholder='Eg. John Doe' className='w-full ~p-[8px]/[12px] rounded-md bg-secondary_blue/80 placeholder:text-slate-200 text-primary_white'
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        >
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
        <section className='layout bg-secondary_blue flex flex-col gap-big' id='contact_us'>
            <div className='w-[100%] text-center flex flex-col gap-small'>
                <h2 className='!text-primary_white hero_header text-center !uppercase'>Contact Us.</h2>
                <p className='para text-end text-primary_white sm:w-[80%]'>get touch in with us for <span className='text-accent_yellow'>bookings</span> or any <span className='text-accent_yellow'>inquiries</span> </p>
            </div>

            <div className='flex max-sm:flex-col max-sm:gap-big gap-small'>

                <div className='w-[100%] md:w-[50%]'>
                    <ContactForm />
                </div>

                <div className='w-[100%] md:w-[50%] flex flex-col gap-small justify-center sm:items-center para text-primary_white'>
                    <OurContacts />
                </div>
            </div>

        </section>
    )
}

export default ContactUs