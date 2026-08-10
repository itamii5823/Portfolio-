import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "A full-stack MERN e-commerce application built with frontend product flows, backend API integration, and scalable data handling.",
      features: [
        "Product listing and responsive frontend shopping experience",
        "Backend API integration with MongoDB-based data management",
        "Structured MERN architecture with reusable components and routes",
      ],
      tech: "React • Node.js • Express • MongoDB • Tailwind CSS",
      code: "https://github.com/itamii5823/E-COMMERCE-WEBSITE",
      live: "https://e-commerce-website-fawn-two.vercel.app/",
    },
    {
      title: "Book Management Platform",
      desc: "A MERN-based web application for browsing and managing books with REST APIs, full-stack integration, and a clean responsive UI.",
      features: [
        "Book browsing and management workflow with backend integration",
        "REST API handling and MongoDB data storage",
        "Responsive React frontend with reusable UI structure",
      ],
      tech: "React • Node.js • Express • MongoDB • Tailwind CSS",
      code: "https://github.com/itamii5823/bookwebsite",
      live: "https://bookwebsite-eta.vercel.app/",
    },
  ];

  const skills = [
    {
      name: "HTML",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      color: "hover:border-[#F16529]",
      bg: "bg-orange-500/20",
    },
    {
      name: "CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      color: "hover:border-[#2965F1]",
      bg: "bg-blue-500/20",
    },
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      color: "hover:border-[#F0DB4F]",
      bg: "bg-yellow-400/20",
    },
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      color: "hover:border-[#61DBFB]",
      bg: "bg-cyan-400/20",
    },
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      color: "hover:border-[#4C9742]",
      bg: "bg-green-500/20",
    },
    {
      name: "Express",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      color: "hover:border-[#b9c0c7]",
      bg: "bg-gray-500/20",
    },
    {
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      color: "hover:border-[#47A248]",
      bg: "bg-green-400/20",
    },
    {
      name: "Tailwind CSS",
      icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
      color: "hover:border-[#38BDF8]",
      bg: "bg-sky-400/20",
    },
  ];

  const navItems = [
    { label: "Home", to: "home" },
    { label: "About", to: "about" },
    { label: "Projects", to: "projects" },
    { label: "Skills", to: "skills" },
    { label: "Contact", to: "contact" },
  ];

  return (
    <div className="bg-[#050507] text-white min-h-screen overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.12),transparent_30%)]"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:56px_56px]"></div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4 flex items-center justify-between">
          <h1 className="font-semibold text-base sm:text-lg tracking-wide text-white">
            SAHIL
          </h1>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-sm text-gray-400">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth
                duration={500}
                className="hover:text-white cursor-pointer transition"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 bg-black/80 backdrop-blur-xl">
            <div className="flex flex-col px-5 py-4 gap-4 text-sm text-gray-300">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  smooth
                  duration={500}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer hover:text-white transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-5 sm:px-6 pt-28 sm:pt-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="uppercase tracking-[0.28em] text-[11px] sm:text-xs text-purple-300 mb-5"
        >
          Full-Stack Web Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.08] max-w-5xl"
        >
          Building responsive{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            full-stack web applications
          </span>{" "}
          with the MERN stack
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-gray-400 max-w-2xl text-sm sm:text-base md:text-lg mt-6 mb-10 leading-relaxed"
        >
          I build web applications using React, Node.js, Express, and MongoDB,
          with a focus on clean UI, backend integration, and practical product
          workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          <Link to="projects" smooth duration={500}>
            <button className="px-5 sm:px-6 py-3 bg-white text-black rounded-lg font-medium hover:scale-[1.02] transition">
              View Projects
            </button>
          </Link>

          <a
            href="https://github.com/itamii5823"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 sm:px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition"
          >
            GitHub
          </a>

          <Link to="contact" smooth duration={500}>
            <button className="px-5 sm:px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition">
              Contact
            </button>
          </Link>
        </motion.div>
      </section>

      {/* DIVIDER */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"></div>

      {/* ABOUT */}
      <section id="about" className="py-20 sm:py-24 md:py-28 px-5 sm:px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-10 md:gap-14 items-start"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-purple-300 mb-4">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              I focus on building practical full-stack products with clean UI and solid backend integration.
            </h2>
          </div>

          <div className="space-y-5 text-gray-400 leading-relaxed text-sm sm:text-[15px] md:text-base">
            <p>
              I’m a MERN stack developer with hands-on experience building
              full-stack applications using React, Node.js, Express, and
              MongoDB. My work focuses on frontend development, backend APIs,
              reusable components, and connecting the full stack into functional
              products.
            </p>
            <p>
              I enjoy working on product workflows, responsive UI, REST APIs,
              and full-stack integration. I’m currently looking for
              opportunities where I can contribute as a frontend or full-stack
              developer and continue improving through real product work.
            </p>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 sm:py-24 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-14">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300 mb-4">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
            Projects that helped me strengthen my full-stack development skills
          </h2>
        </div>

        <div className="space-y-8 sm:space-y-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-purple-500/40 transition"
            >
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
                {project.desc}
              </p>

              <div className="mb-6">
                <p className="text-sm font-medium text-white mb-3">
                  Key highlights
                </p>
                <ul className="space-y-2 text-gray-400 text-sm sm:text-[15px]">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-cyan-400 mt-[2px]">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-sm text-purple-300 mb-6 leading-relaxed">
                {project.tech}
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-medium hover:scale-[1.02] transition"
                  >
                    Live Demo
                  </a>
                )}

                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg border border-white/10 text-sm hover:bg-white/5 transition"
                >
                  View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"></div>

      {/* SKILLS */}
      <section id="skills" className="py-20 sm:py-24 md:py-28 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-sm uppercase tracking-[0.25em] text-purple-300 mb-4">
            Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
            Tools I use to build web applications
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            My current stack is centered around MERN development, with a focus
            on responsive frontend interfaces, backend APIs, and MongoDB-based
            data handling.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`p-5 sm:p-6 rounded-2xl bg-[#111] border border-[#1f1f1f] flex flex-col items-center gap-4 ${skill.color} transition`}
            >
              <div className={`p-3 sm:p-4 rounded-xl ${skill.bg}`}>
                <img src={skill.icon} alt={skill.name} className="w-9 h-9 sm:w-10 sm:h-10" />
              </div>
              <p className="text-sm text-gray-300 text-center">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 sm:py-28 md:py-32 px-5 sm:px-6 text-center max-w-4xl mx-auto"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300 mb-4">
          Contact
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 leading-tight">
          Let’s build something meaningful together.
        </h2>

        <p className="text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
          I’m currently looking for frontend and full-stack opportunities where
          I can contribute, learn from real product work, and keep improving as
          a developer.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:sahilbansal5911@gmail.com"
            className="px-6 sm:px-8 py-3 bg-white text-black rounded-lg font-medium hover:scale-[1.02] transition"
          >
            sahilbansal5911@gmail.com
          </a>

          <a
            href="https://github.com/itamii5823"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 sm:px-8 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 text-sm py-8 sm:py-10 border-t border-white/5 px-4">
        © 2026 Sahil — Full-Stack Web Developer
      </footer>
    </div>
  );
}

export default App;
