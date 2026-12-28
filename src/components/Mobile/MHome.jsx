import gsap  from "gsap";
import { useGSAP } from '@gsap/react';
import React from "react";
import { profile, socials, socialIcon, resolveImage } from '../../data';

const MHome = React.forwardRef((props, ref) => {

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
        <div ref={ref} className='overflow-hidden'>
            <div className='flex flex-col' id="details">
                <div className="px-5 pt-5 pb-2 flex flex-col items-start">
                    <div className="font-extrabold text-2xl sm:text-3xl leading-tight">Hello,</div>
                    <div className="mt-1 text-lg sm:text-xl font-semibold text-gray-300">This is</div>
                    <div className="font-extrabold text-3xl sm:text-4xl text-pink-600 whitespace-nowrap leading-tight">{(profile.name || '').toUpperCase()}<span className="text-white">,</span></div>
                    <p className="mt-3 text-base sm:text-lg font-semibold text-gray-300 leading-snug">
                        a <span className="text-green-400 font-extrabold text-xl sm:text-2xl">{profile.role}</span> {profile.headline}.
                    </p>
                    <div className="inline-flex flex-col items-center mt-6">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {socials.map((social) => (
                            <div key={social.url} title={social.name} onClick={() => window.open(social.url, '_blank')} className={`h-8 hover:cursor-pointer hover:scale-110 transition-transform ${(social.name || '').toLowerCase() === 'geeksforgeeks' ? 'w-14' : 'w-8'}`}>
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
            <div className="flex flex-col mt-5 w-screen border bg-white" id="line"></div>
            <div className='items-center flex justify-center'>
                <img className='h-full w-full' id='img' src={resolveImage(profile.heroImage)} alt="" />
            </div>            
        </div>
    )
});

export default MHome;