"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

export default function Navigation({ scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skill" }, // make sure this matches section id exactly
    { name: "Contact", id: "contact" },
  ]

  // Smooth scroll with offset for fixed navbar
  const handleScroll = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // navbar height
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
      setMobileMenuOpen(false) // close mobile menu on click
    }
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "py-4 bg-slate-950/80 backdrop-blur-xl border-b border-white/10" : "py-6 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Branding */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => handleScroll('about')} // scroll to top / about
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-xl flex items-center justify-center font-black text-slate-950">
            GK
          </div>
          <span className="text-2xl font-black text-white">
            GOURAV<span className="text-cyan-400">.</span>
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleScroll(link.id)}
              className="px-5 py-2 text-sm font-bold text-slate-400 hover:text-cyan-400 transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-1/2 group-hover:left-1/4"></span>
            </motion.button>
          ))}
          <button
            onClick={() => handleScroll('contact')}
            className="ml-4 px-6 py-2.5 bg-white text-slate-950 font-bold rounded-xl hover:bg-cyan-400 hover:text-white transition-all"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-cyan-400">
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleScroll(link.id)}
                  className="text-2xl font-bold text-left text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => handleScroll('contact')}
                className="mt-2 px-6 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold hover:bg-cyan-500 transition-all"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
