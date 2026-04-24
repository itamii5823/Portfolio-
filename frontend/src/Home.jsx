import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

function App() {
  const projects = [
  {
    title: "E-Commerce Website",
    desc: "Full-stack e-commerce application with product listing and backend API integration.",
    tech: "React • Node • Express • MongoDB",
    code: "https://github.com/itamii5823/E-COMMERCE-WEBSITE",
    
  },
  {
    title: "Book Management Website",
    desc: "Web application for browsing and managing books with REST API integration.",
    tech: "React • Node • Express • MongoDB",
    code: "https://github.com/itamii5823/bookwebsite",
    live:"https://bookwebsite-g8rv-lhf9shulc-itamii5823s-projects.vercel.app/",
  },
];
  return (
    <div className="bg-[#050507] text-white min-h-screen selection:bg-purple-500 selection:text-white overflow-hidden">

      {/* BACKGROUND GRID */}
      <div className="fixed inset-0 -z-10 opacity-[0.05]">
        <div className="w-full h-full "></div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="font-semibold text-lg text-gray-400">
            SAHIL
          </h1>

         <div className="flex gap-8 text-sm text-gray-400">
        <Link to="home" smooth duration={500} className="hover:text-white cursor-pointer">Home</Link>
        <Link to="about" smooth duration={500} className="hover:text-white cursor-pointer">About</Link>
        <Link to="projects" smooth duration={500} className="hover:text-white cursor-pointer">Projects</Link>
        <Link to="skills" smooth duration={500} className="hover:text-white cursor-pointer">Skills</Link>
        <Link to="contact" smooth duration={500} className="hover:text-white cursor-pointer">Contact</Link>
        </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          
          className="text-6xl md:text-8xl font-bold leading-tight mb-6"
        >
          <span className="text-gray-400">
           MERN Stack Developer
          </span>
          <br />
          & Full Stack Engineer
        </motion.h1>

        <p className="text-gray-400 max-w-xl text-lg mb-10">
          I build full-stack web applications using React, Node.js, and MongoDB with focus on performance and real-world functionality.
        </p>

        <div className="flex gap-4">
          <Link to="projects" smooth duration={500}>
          <button className="px-6 py-3 bg-gray-400 rounded-lg">
           Explore Work
           </button>
          </Link>

          <Link to="contact" smooth duration={500}>
          <button className="px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5">
          Contact
           </button>
           </Link>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"></div>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-semibold mb-6"
        >
          Not Just Code
        </motion.h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          I am a full-stack developer specializing in the MERN stack. I enjoy building scalable web applications and solving real-world problems through clean and efficient code.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-16">Projects</h2>

       <div className="space-y-16">
       {projects.map((project, i) => (
        <div
        key={i}
         className="p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#6366f1] transition"
       >
      <h3 className="text-2xl font-semibold mb-3">
        {project.title}
      </h3>

      <p className="text-gray-400 mb-4">
        {project.desc}
      </p>

      <div className="text-sm text-[#6366f1] mb-4">
        {project.tech}
      </div>

      <div className="flex gap-6 text-sm">

        {/* LIVE */}
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#6366f1]"
        >
          Live
        </a>

        {/* CODE */}
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white"
        >
          Code
        </a>

      </div>
    </div>
  ))}
        </div>  
      </section>

      {/* DIVIDER */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"></div>

      {/* SKILLS */}
      <section id="skills" className="py-28 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-16 text-center">
          Skills & Tools
        </h2>

       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

  {/* HTML */}
  <div
    
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#F16529] transition"
  >
    <div className="p-4 rounded-lg bg-orange-500/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">HTML</p>
  </div>

  {/* CSS */}
  <div
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#6366f1] transition"
  >
    <div className="p-4 rounded-lg bg-blue-500/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">CSS</p>
  </div>

  {/* JavaScript */}
  <div
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#F0DB4F] transition"
  >
    <div className="p-4 rounded-lg bg-yellow-400/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">JavaScript</p>
  </div>

  {/* React */}
  <div
   
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#57C6E3] transition"
  >
    <div className="p-4 rounded-lg bg-cyan-400/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">React</p>
  </div>

  {/* Node */}
  <div
   
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#4C9742] transition"
  >
    <div className="p-4 rounded-lg bg-green-500/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">Node.js</p>
  </div>

  {/* Express */}
  <div
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#a3aab2] transition"
  >
    <div className="p-4 rounded-lg bg-gray-500/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">Express</p>
  </div>

  {/* MongoDB */}
  <div
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#962dca] transition"
  >
    <div className="p-4 rounded-lg bg-green-400/20">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">MongoDB</p>
  </div>

  {/* Tailwind */}
  <div
    
    className="p-6 rounded-xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 hover:border-[#27f289] transition"
  >
    <div className="p-4 rounded-lg bg-sky-400/20">
      <img src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" className="w-10 h-10" />
    </div>
    <p className="text-sm text-gray-300">Tailwind</p>
  </div>

</div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 text-center">
        <h2 className="text-4xl font-semibold mb-6">
          Let’s Create Something{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Amazing
          </span>
        </h2>

        <p className="text-gray-400 mb-10">
          Ready to build something unique? Let’s talk.
        </p>

        <button className="px-8 py-3 bg-gray-400 rounded-lg">
          Get In Touch
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 text-sm py-10 border-t border-white/5">
        © 2026 SAHIL — Crafted with precision
      </footer>

    </div>
  );
}

export default App;