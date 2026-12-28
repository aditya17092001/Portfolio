import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile as info, resolveImage } from '../data';

gsap.registerPlugin(ScrollTrigger);

const About = React.forwardRef((props, ref) => {

    useEffect(() => {
        const profile = gsap.from('#profile', {
            opacity: 0,
            x: -500,
            duration: 1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: '#profile',
                start: "top 65%", 
                end: "top 80%",   
                // markers: true,
                toggleActions: "play none none reverse",
            }
        });

        const bd = gsap.from('#bd', {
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

        const heading = gsap.from('#heading', {
            scale: 0,
            y: 10,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#heading",
                start: "top 65%",  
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
            if (heading.scrollTrigger) {
                heading.scrollTrigger.kill();
            }
        };
    }, []);

    return (
        <div ref={ref} className='flex justify-center mt-42 overflow-hidden smpc:mt-40'>
            <div className='w-[50%] ' id='profile'>
                <div className=' flex justify-center'>
                    <img className="h-72 w-72 rounded-full hover:cursor-pointer hover:rounded-xl transform hover:scale-105 transition ease-in-out duration-700 smpc:h-64 smpc:w-64" src={resolveImage(info.image)} alt="" />
                </div>
                <div className='ml-36 flex mt-5'>
                    <div className='w-2/5 font-semibold text-gray-400 text-2xl smpc:text-xl text-right mr-10 smpc:text-left'>
                        <div className=' mt-1'>NAME</div>
                        <div className=' mt-1'>BIRTHDAY</div>
                        <div className=' mt-1'>ADDRESS</div>
                        <div className=' mt-1'>PHONE</div>
                        <div className=' mt-1'>EMAIL</div>
                    </div>
                    <div className='w-3/5 text-xl smpc:text-lg'>
                        <div className=' mt-[8.5px] smpc:mt-[4px]'>{info.name}</div>
                        <div className=' mt-2 smpc:mt-1'>{info.birthday}</div>
                        <div className=' mt-2 smpc:mt-1'>{info.address}</div>
                        <div className=' mt-2 smpc:mt-1'>{info.phone}</div>
                        <div className=' mt-2 smpc:mt-1'>{info.email}</div>
                    </div>
                </div>

            </div>
            <div className='w-[50%] mr-5'>
                <div className='text-green-400 text-2xl mb-2' id='heading'>WHO I AM?</div>
                <div className='text-xl flex-col justify-center mr-5 smpc:text-lg text-justify' id='bd'>
                    {info.about}
                </div>
            </div>
        </div>
    );
});

export default About;
