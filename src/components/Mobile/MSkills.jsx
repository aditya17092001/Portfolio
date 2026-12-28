import React from 'react'
import MCard from './MCard';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

import { skills as skillList, skillIcon } from '../../data';
gsap.registerPlugin(ScrollTrigger);
const MSkills = React.forwardRef((props, ref) => {



    
    useEffect(() => {
        const skills = gsap.from('#skill', {
            opacity: 0,
            scale: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#skill",
                start: "top 68%",
                end: "top 85%",
                // markers: true,
                toggleActions: "play none none reverse",
            }
        })
        const skillsheading = gsap.from('#skillsHeading', {
            opacity: 0,
            scale: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#skillsHeading",
                start: "top 80%",
                end: "top 85%",
                // markers: true,
                toggleActions: "play none none reverse",
            }
        })
        
        return () => {
            if(skills.scrollTrigger) {
                skills.scrollTrigger.kill();
            }
        }
    }, [])
    
    return (

        <div ref={ref} className='overflow-hidden my-10 '>
            <div className='flex justify-center text-3xl font-bold  text-pink-600 mt-10  ' id='skillsHeading'>Skills</div>
            <div  className=' overflow-hidden py-5'>
                <div className="flex flex-wrap justify-center">
                    {skillList.map((obj, index) => (
                        <div key={index} className="inline-block mr-8" id='skill'>
                            <div><MCard name={obj.name} icon={skillIcon(obj)} /></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
});

export default MSkills
