import gsap  from "gsap";
import { useGSAP } from '@gsap/react';

function Navbar({ scrollToHome, scrollToAbout, scrollToExperience, scrollToEducation, scrollToProjects, scrollToSkills, scrollToContacts }) {
    const tl = gsap.timeline();
    useGSAP(() => {
        tl.from('#name', {
            y: 50,
            opacity: 0,
            duration: 1,
            delay: 0.5,
        }),
        tl.from('#list > div', {
            y: 50,
            opacity: 0,
            // duration: 1,
            stagger: 0.2
        }), 
        tl.from('#border', {
            y: 50,
            opacity: 0,
            // duration: 1
        })
    }, [])

    return (
        <div>
            <div className="flex justify-between items-center mx-6 lg:mx-24 pt-5 h-16" id="nav">
                <div className="text-2xl lg:text-3xl text-green-400 font-bold cursor-pointer whitespace-nowrap" id='name'>UDATA ADITYA</div>
                <div className="flex text-base lg:text-lg" id="list">
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToHome}>Home</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToAbout}>About</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToSkills}>Skills</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToExperience}>Experience</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToEducation}>Education</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToProjects}>Projects</div>
                    <div className="px-2 lg:px-5 cursor-pointer hover:text-green-400" onClick={scrollToContacts}>Contact</div>
                </div>
            </div>
            <div className="border-2 border-gray-900 border-b-white pt-2" id="border">
            </div>
        </div>
    )
}

export default Navbar;
