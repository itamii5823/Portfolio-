import React from 'react'

function Nav() {
  return (
     <nav className="fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center 
    bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10">

      <h1 className="text-xl font-semibold tracking-wide">
        Portfolio
      </h1>

      <div className="flex gap-8 text-gray-300">
        <a href="#home" className="hover:text-white transition">Home</a>
        <a href="#projects" className="hover:text-white transition">Projects</a>
        <a href="#contact" className="hover:text-white transition">Contact</a>
      </div>

    </nav>
  )
}

export default Nav