"use client"

import { motion } from "framer-motion"
import { Code2, Rocket, Heart, Database, Server } from "lucide-react"

export default function About() {
  // Stats updated with Gourav Kumar's professional background
  const stats = [
    { 
      label: "Role", 
      value: "Software Engineer Trainee", // [cite: 10]
      icon: <Server className="text-cyan-400" />, 
      targetId: "experience" 
    },
    { 
      label: "Expertise", 
      value: ".NET Core 9 & SQL", // [cite: 23, 32]
      icon: <Database className="text-emerald-400" />, 
      targetId: "skills" 
    },
    { 
      label: "Passion", 
      value: "Full-Stack Development", // [cite: 3]
      icon: <Heart className="text-pink-400" />, 
      targetId: null 
    },
  ]

  // Resume download handler for Gourav Kumar
  const handleDownload = () => {
    window.open("/Gourav_Kumar_Resume.pdf", "_blank")
  }

  // Smooth scroll to section
  const scrollToSection = (id) => {
    if (!id) return
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // Navbar height offset
      const topPos = element.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top: topPos, behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Profile Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 glass-effect p-4">
              <div className="aspect-[4/5] rounded-[2.5rem] bg-slate-800 overflow-hidden flex items-center justify-center group">
                <img
                  src="/Gourav.jpeg" // Updated to use your uploaded image
                  alt="Gourav Kumar Profile"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = "https://via.placeholder.com/400x500/1e293b/ffffff?text=Gourav+Kumar"
                  }}
                />
              </div>
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-3xl rounded-full" />
          </motion.div>

          {/* Right: About Content for Gourav Kumar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
              Turning Vision into <span className="text-gradient">Scalable Reality</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Hello! I'm <span className="text-white font-bold">Gourav Kumar</span>[cite: 1], a 
              <span className="text-cyan-400 font-semibold"> Full-Stack Developer</span> [cite: 3] 
              specializing in the .NET ecosystem. Currently, I am a 
              <span className="text-white"> Software Engineer Trainee</span> at Roamkaro Technology[cite: 10], 
              where I focus on building robust APIs and optimizing application performance using 
              <span className="text-white"> ASP.NET Core 9, SQL Server, and Entity Framework Core</span>[cite: 15, 23].
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  onClick={() => scrollToSection(stat.targetId)}
                  className={`glass-effect p-6 rounded-3xl border border-white/5 text-center group hover:border-cyan-500/30 transition-all hover-lift min-h-[160px] flex flex-col justify-center items-center ${stat.targetId ? 'cursor-pointer' : ''}`}
                >
                  <div className="mb-3 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-white leading-tight">{stat.value}</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <motion.button
              onClick={handleDownload}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-black rounded-2xl shadow-xl hover:shadow-cyan-500/20 transition-all"
            >
              Download Resume
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}