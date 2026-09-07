"use client"

import { motion } from "framer-motion"

export default function Hero() {
  const scrollToProjects = () => {
    const projectSection = document.getElementById("projects")
    projectSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-[140px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-[140px] animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 text-center px-6"
      >
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-bold mb-6 inline-block tracking-widest uppercase"
        >
          .NET Full-Stack Developer
        </motion.span>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-none text-white">
          Gourav <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            Kumar
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
          Backend-focused <span className="text-white">.NET Full-Stack Developer</span> building
          <span className="text-white"> enterprise web applications</span> and
          <span className="text-white"> RESTful APIs</span> using
          <span className="text-white"> ASP.NET Core 9, EF Core, SQL Server</span>, with strength in
          <span className="text-white"> Clean Architecture</span>, database optimization, and
          <span className="text-white"> AI/LLM automation</span>.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <button
            onClick={scrollToProjects}
            className="px-12 py-4 bg-white text-slate-950 font-black rounded-2xl hover:bg-cyan-400 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            View My Work
          </button>

          <a
            href="mailto:gouravantalvines20@gmail.com"
            className="px-12 py-4 border border-white/20 rounded-2xl text-white font-bold hover:border-cyan-400 hover:text-cyan-400 transition-all"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  )
}