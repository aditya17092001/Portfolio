import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile as info, resolveImage } from '../../data';

gsap.registerPlugin(ScrollTrigger);

const MAbout = React.forwardRef((props, ref) => {

    useEffect(() => {
        const profile = gsap.from('#profile', {
            opacity: 0,
            x: -500,
            duration: 1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: '#profile',
                start: "top 60%", 
                end: "top 80%",   
                // markers: true,
                toggleActions: "play none none reverse",
            }
        });

        const bd = gsap.from('#bd, #gheading', {
            x: 500,
            opacity: 0,
            duration: 1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: '#bd',
                start: "top 65%", 
                end: "top 80%",   
                // markers: true,
                toggleActions: "play none none reverse",
            }
        }); 

        const aboutHeading = gsap.from('#aboutHeading', {
            scale: 0,
            y: 10,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#aboutHeading",
                start: "top 80%",  
                end: "top 80%",
                // markers:true,
                toggleActions: "play none none reverse",
            }
        });

        return () => {
            if (profile.scrollTrigger) {
                profile.scrollTrigger.kill();
            }
            if (bd.scrollTrigger) {
                bd.scrollTrigger.kill();
            }
            if (aboutHeading.scrollTrigger) {
                aboutHeading.scrollTrigger.kill();
            }
        };
    }, []);

    return (
        <div ref={ref} className='mt-24 overflow-hidden '>
            <div className='text-pink-600 text-2xl font-bold text-center mb-2' id='aboutHeading'>ABOUT ME</div>
            <div className='' id='profile'>
                <div className=' flex justify-center'>
                    <img className="h-72 w-72 rounded-full hover:cursor-pointer hover:rounded-xl transform hover:scale-105 transition ease-in-out duration-700 " src={resolveImage(info.image)} alt="" />
                </div>
                <div className='flex justify-center mt-5'>
                    <div className='font-semibold  text-lg pl-3 ml-1'>
                        <div className=' mt-1'> <span className='text-gray-400'>NAME</span>   <span className='ml-10'>{info.name}</span></div>
                        <div className=' mt-1'><span className='text-gray-400'>BIRTHDAY</span><span className='ml-2'>{info.birthday}</span></div>
                        <div className=' mt-1'><span className='text-gray-400'>ADDRESS</span><span className='ml-4'>{info.address}</span></div>
                        <div className=' mt-1'><span className='text-gray-400'>PHONE</span>  <span className=' ml-7'>{info.phone}</span></div>
                        <div className=' mt-1'><span className='text-gray-400'>EMAIL</span>  <span className=' ml-10'>{info.email}</span></div>
                    </div>
                </div>

            </div>
            <div className='w-full p-5'>
            <div className='text-green-400 text-2xl font-bold text-center mb-2' id='gheading'>WHO I AM?</div>
                <div className='bg-gray-800 rounded-lg p-5 text-base flex-col justify-center mt-5 text-justify' id='bd'>
                    {info.about}
                </div>
            </div>
        </div>
    );
});

export default MAbout;
