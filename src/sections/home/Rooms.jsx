import React, { useEffect, useRef, useState } from 'react'

const Rooms = () => {

    const [roomDisplay, setRoomDisplay] = useState(0)
    let prevRoomDisplay = useRef(null)

    let slideRef = useRef(null)

    let activeClassList = 'w-[80vw]';
    let nonActiveClassList = 'w-[20vw]';

    const rooms = [
        {
            roomNo: 1,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },
        {
            roomNo: 2,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },

        {
            roomNo: 3,
            roomName: "Double Room",
            rommPrice: "2200",
            roommPicture: "siklesh_1.jpg"
        },

    ]
    function addRoomDisplay() {
        if (roomDisplay + 1 < rooms.length) {
            prevRoomDisplay.current = roomDisplay
            setRoomDisplay(roomDisplay + 1)
        }
    }

    function decreaseRoomDisplay() {
        if (roomDisplay > 0) {
            prevRoomDisplay.current = roomDisplay
            setRoomDisplay(roomDisplay - 1)
            console.log('nnn')
        }
    }


    useEffect(() => {
        changeSlideFront();

    }, [roomDisplay])


    function changeSlideFront() {

        console.log("jjj", roomDisplay)
        console.log("kkkk", prevRoomDisplay.current)


        if (prevRoomDisplay.current < roomDisplay) {
            slideRef.current.style.transform = `translateX(-${18 * roomDisplay}%)`;
            changeSlideClass();
        }

        else if (prevRoomDisplay.current > roomDisplay) {
            console.log("ma yeta aayera")
            slideRef.current.style.transform = `translateX(-${18*roomDisplay}%)`;
            changeSlideClass();
        }

        function changeSlideClass() {
            slideRef.current.querySelectorAll('div').forEach(each => {
                if (each.dataset.slide == roomDisplay) {
                    console.log('helll')
                    console.log(each)
                    each.classList.remove(nonActiveClassList)
                    each.classList.add(activeClassList)
                }
                else if (each.dataset.slide == prevRoomDisplay.current) {
                    console.log("first")
                    each.classList.remove(activeClassList)
                    each.classList.add(nonActiveClassList)
                }
            });
        }
    }
    return (
        <section className=' h-[140vh] bg-gradient-to-b from-secondary_blue from-[50%] to-primary_white flex flex-col gap-big  ~pb-[24px]/[80px] relative overflow-hidden'>

            <div className='layout h-[100%]'>
                <div className='w-[100%] text-center'>
                    <h2 className='text-primary_white hero_header !uppercase'>Rooms.</h2>
                    <p className='para text-end text-primary_white sm:w-[70%] '>find <span className='text-accent_yellow'>rooms</span> suitable for your stay.</p>
                </div>

                <div className='w-[100%]  h-[100%] relative'>

                    <div className='h-[100%] border-accent_yellow border-solid border-[1px] absolute w-[80%] -translate-x-[50%] z-0'></div>


                    <div className='flex justify-between ~py-[16px]/[32px]'>
                        <div className='flex flex-col'>
                            <p className='capitalize mini-header !text-primary_white'>Double Bed</p>
                            <div className='flex items-end text-primary_white'>
                                <p className='para'>Rs. 2800/</p>
                                <p>day</p>
                            </div>
                        </div>

                        <div className='flex gap-small w-fit'>
                            <div className='w-[50%]'>
                                <i className="fa-solid fa-arrow-left mini-header text-primary_white cursor-pointer"
                                    onClick={decreaseRoomDisplay}
                                ></i>
                            </div>
                            <div className='w-[50%]'>
                                <i className="fa-solid fa-arrow-right  w-[100%] mini-header text-primary_white cursor-pointer "
                                    onClick={addRoomDisplay}
                                ></i>
                            </div>
                        </div>

                    </div>

                </div>
            </div>


            {/* room slider */}
            <div className='absolute w-[100%] bottom-4 h-[60%] flex gap-small items-center overflow-hidden ~pl-[24px]/[80px] '>

                <div className='main_container h-full flex gap-small items-center' ref={slideRef}>
                    <div className='each_img w-[80vw] aspect-square bg-purple-300' data-slide={0}>
                        <img src="/siklesh_1.jpg" alt="" className='object-cover w-full aspect-square self-center' />
                    </div>

                    <div className='each_img w-[30vw] aspect-square bg-purple-300' data-slide={1}>
                        <img src="/siklesh_1.jpg" alt="" className='object-cover w-full aspect-square' />
                    </div>

                    <div className='each_img w-[30vw] aspect-square bg-purple-300' data-slide={2}>
                        <img src="/siklesh_1.jpg" alt="" className='object-cover w-full aspect-square' />
                    </div>
                </div>

            </div>

        </section >
    )
}

export default Rooms