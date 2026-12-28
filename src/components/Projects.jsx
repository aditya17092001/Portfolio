import React, { useEffect } from 'react'
import ProjectCard from './ProjectCard'
import gsap from 'gsap';
import { projects, resolveImage } from '../data';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);
const Projects = React.forwardRef((props, ref) => {

    useEffect(() => {
        
        const projects = gsap.from('#projects > div', {
            opacity: 0,
            scale: 0,
            duration: 1.7,
            stagger: 0.2,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#projects",
                start: "top 40%",
                end: "top 100%",
                // markers: true,
                toggleActions: "play none none reverse",
            }
        })

        const projectHeading = gsap.from('#projectHeading', {
            opacity: 0,
            scale: 0,
            duration: 1.7,
            stagger: 0.1,
            ease: "back.inOut",
            scrollTrigger: {
                trigger: "#projects",
                start: "top 80%",
                end: "top 100%",
                // markers: true,
                toggleActions: "play none none reverse",
            }
        })
        return () => {
            
        }
    }, [])
    
    return (
        <div ref={ref} className='mt-5 overflow-hidden'>
            <div className='text-5xl font-bold text-pink-600 flex justify-center smpc:text-3xl' id='projectHeading'>Projects</div>

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 px-4 sm:px-10 mt-6 justify-items-center' id='projects'>
                {projects.map((p) => (
                    <div key={p.title} className='w-full flex justify-center'>
                        <ProjectCard title={p.title} img={resolveImage(p.image)} description={p.description} techStack={p.techStack} liveLink={p.liveLink || undefined} GitHubRepo={p.repo} />
                    </div>
                ))}
            </div>
        </div>
    )
});

export default Projects

