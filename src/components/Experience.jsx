import React, { useEffect } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import { experience as jobs } from '../data';

const Experience = React.forwardRef((props, ref) => {
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('#expHeading', {
                opacity: 0,
                scale: 0,
                duration: 1.2,
                ease: 'back.inOut',
                scrollTrigger: { trigger: '#expHeading', start: 'top 85%', toggleActions: 'play none none reverse' },
            });
            gsap.from('#expList > div', {
                opacity: 0,
                y: 60,
                duration: 1,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: { trigger: '#expList', start: 'top 85%', toggleActions: 'play none none reverse' },
            });
        });
        return () => ctx.revert();
    }, [])
    return (
        <div ref={ref} className='overflow-hidden pt-8 pb-6 px-4 sm:px-8 lg:px-24'>
            <div className='flex justify-center text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-600' id='expHeading'>Experience</div>
            <div className='mt-8 mx-auto max-w-5xl flex flex-col gap-8' id='expList'>
                {jobs.map((job) => (
                    <div key={job.company} className='rounded-3xl bg-gray-800 p-5 sm:p-8 shadow-lg shadow-white/30 hover:shadow-none transition-shadow'>
                        <div className='flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1'>
                            <div className='text-xl sm:text-2xl font-semibold text-green-400'>{job.company}</div>
                            <div className='text-sm sm:text-base text-gray-300'>{job.period}</div>
                        </div>
                        <div className='flex flex-col sm:flex-row sm:justify-between gap-1 mb-4'>
                            <div className='italic text-base sm:text-lg'>{job.role}</div>
                            <div className='text-sm sm:text-base text-gray-400'>{job.location}</div>
                        </div>
                        <ul className='list-disc pl-5 space-y-2 text-sm sm:text-base text-gray-200 break-words'>
                            {(job.points || []).map((p, i) => <li key={i}>{p}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
});
export default Experience
