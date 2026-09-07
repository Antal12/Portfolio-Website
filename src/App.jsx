"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

import Navigation from "./components/Navi" // <-- FIXED: Capital 'N'
import Hero from "./components/Hero"
import About from "./components/About"
import Experience from "./components/Exp"
import Project from "./components/Project"
import Skill from "./components/Skill"
import Education from "./components/Education"
import Contact from "./components/Contact"
import GetInTouch from "./components/git"

import "./index.css"

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex flex-col gap-24 pb-20 bg-slate-950 text-white min-h-screen selection:bg-cyan-500/30">
      {/* Navigation */}
      <Navigation scrolled={scrolled} />

      <main className="flex flex-col">
        {/* Hero */}
        <Hero />

        <div className="space-y-0">
          {/* About */}
          <About />

          {/* Experience */}
          <Experience />

          {/* Projects */}
          <Project />

          {/* Skills */}
          <Skill />

          {/* Education */}
          <Education />

          {/* Contact */}
          <div className="relative">
            <Contact />
            <GetInTouch />

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-cyan-500/5 blur-[120px] rounded-full -z-10" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-lg flex items-center justify-center font-black text-slate-950 text-sm">
              GK
            </div>
            <span className="font-bold tracking-tight text-white">
              Gourav Kumar
            </span>
          </div>

          {/* Copyright */}
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} Designed & Built by Gourav Kumar
          </p>

          {/* Social */}
          <div className="flex gap-6 text-slate-400 text-sm">
            <a
              href="https://github.com/Antal12"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/gourav-kumar-193b651b5/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}