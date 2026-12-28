import gsap  from "gsap";
import { useGSAP } from '@gsap/react';

import React from "react";
import { profile, socials, socialIcon, resolveImage } from '../data';

const Home = React.forwardRef((props, ref) => {

    useGSAP(() => {
        gsap.from('#img', {
            x: 500,
            opacity: 0,
            duration: 2,
            delay: 2,
            ease: "back.inOut",
        }), 
        gsap.from('#details', {
            opacity: 0,
            x: -500,
            duration: 2,
            delay: 2,
            ease: "back.inOut"
        }),
        gsap.from('#line', {
            y: 500,
            duration: 2,
            delay: 2,
            ease: "back.inOut"
        })
    },[])

    return (
        <div ref={ref} className='flex overflow-hidden'>
            <div className='w-2/5 flex flex-col justify-center' id="details">
                <div className="ml-20 mr-6 smpc:ml-10 flex flex-col items-start">
                    <div className="font-extrabold text-3xl xl:text-4xl smpc:text-2xl leading-tight">Hello,</div>
                    <div className="mt-1 text-xl xl:text-2xl smpc:text-lg font-semibold text-gray-300">This is</div>
                    <div className="font-extrabold text-2xl xl:text-3xl smpc:text-xl text-pink-600 whitespace-nowrap leading-tight">{(profile.name || '').toUpperCase()}<span className="text-white">,</span></div>
                    <p className="mt-1 text-lg xl:text-xl smpc:text-base font-semibold text-gray-300 leading-snug max-w-xl">
                        a <span className="text-green-400 font-extrabold text-2xl xl:text-3xl smpc:text-xl">{profile.role}</span> {profile.headline}.
                    </p>
                    <div className="inline-flex flex-col items-center mt-6">
                    <div className="flex flex-wrap items-center justify-center gap-5">
                        {socials.map((social) => (
                            <div key={social.url} title={social.name} onClick={() => window.open(social.url, '_blank')} className={`h-9 smpc:h-7 hover:cursor-pointer hover:scale-110 transition-transform ${(social.name || '').toLowerCase() === 'geeksforgeeks' ? 'w-16 smpc:w-10' : 'w-9 smpc:w-7'}`}>
                                {socialIcon(social)}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center mt-6 hover:cursor-pointer" onClick={() => window.open(profile.resumeUrl, '_blank')}>
                        <span className="font-bold text-2xl text-pink-600">Resume</span>
                        <div className="animate-bounce h-9 w-9 bg-gray-700 rounded-full ml-3 flex flex-col justify-center shadow-sm shadow-white">
                            <svg className="h-6"version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" enableBackground="new 0 0 32 32" xmlSpace="preserve" fill="#ffffff" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <line fill="none" stroke="#ffffff" strokeWidth="2" strokeMiterlimit="10" x1="16" y1="26" x2="16" y2="4"></line> <polyline fill="none" stroke="#ffffff" strokeWidth="2" strokeMiterlimit="10" points="24.5,18 16,26.5 7.5,18 "></polyline> </g></svg>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col mt-12 ml-20 w-1 h-[450px] border bg-white shadow-2xl shadow-gray-300/50 smpc:w-0 smpc:mt-8 smpc:h-[400px]" id="line"></div>
            <div className='w-3/5 items-center flex justify-center'>
                <img className='max-h-full w-4/5 smpc:h-full  smpc:w-auto' id='img' src={resolveImage(profile.heroImage)} alt="" />
            </div>            
        </div>
    )
});

export default Home;