import React from 'react'
const ProjectCard = ({ img, title, description, techStack, liveLink, GitHubRepo }) => {
    const btn = 'text-white bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300 font-medium rounded-full text-sm px-5 py-2.5 text-center'
    return (
        <div className='w-full max-w-sm sm:max-w-md h-full flex flex-col border rounded-3xl bg-gray-800 shadow-lg shadow-white/50 hover:shadow-none overflow-hidden'>
            {img
                ? <img className='w-full aspect-video object-cover border-b' src={img} alt={title} />
                : <div className='w-full aspect-video flex items-center justify-center border-b bg-gradient-to-br from-pink-600 via-purple-700 to-green-500 text-white text-3xl font-bold tracking-widest'>RAG</div>}
            <div className='flex flex-col flex-1'>
                <div className='text-xl sm:text-2xl font-semibold text-center text-green-400 pt-3 px-3'>{title}</div>
                <div className='p-3 text-sm sm:text-base'>{description}</div>
                <div className='px-3 pb-3 text-sm sm:text-base'><span className='font-bold'>Tech Stack: </span>{techStack}</div>
                <div className='flex flex-wrap justify-between gap-3 p-3 mt-auto'>
                    <button type='button' disabled={liveLink === undefined} className={`${btn} ${liveLink === undefined ? 'cursor-no-drop opacity-60' : ''}`} onClick={() => { if (liveLink !== undefined) { window.open(liveLink, '_blank'); } }}>Live Link</button>
                    <button type='button' className={btn} onClick={() => { window.open(GitHubRepo, '_blank') }}>GitHub Repo</button>
                </div>
            </div>
        </div>
    )
}
export default ProjectCard
