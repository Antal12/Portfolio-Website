"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export default function Project() {
  const [searchTerm, setSearchTerm] = useState("")

  const projects = [
    {
      title: "Property Management System (PMS)",
      cat: "ASP.NET Core • MVC • SQL Server",
      img: "pms.jpg",
      desc: "Enterprise-level Extranet module built at Roamkaro Technology. Includes role-based access, Razor views, API integrations, and optimized SQL queries.",
      link: "#"
    },
    {
      title: "CRM System (Backend)",
      cat: "ASP.NET Core • REST APIs • JWT",
      img: "crm.jpg",
      desc: "Scalable CRM backend built using Clean Architecture with secure authentication, role-based access, and optimized database design.",
      link: "#"
    },
    {
      title: "API Management & Monitoring",
      cat: "ASP.NET Core • Postman • CI/CD",
      img: "api.jpg",
      desc: "Designed and tested high-performance APIs with Postman monitoring, ensuring stability, logging, and sub-200ms response times.",
      link: "#"
    }
  ]

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cat.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section id="projects" className="py-24 px-6 bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-black mb-6 text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full px-6 py-3 rounded-2xl bg-slate-800/80 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div className="relative">
          <motion.div
            className="flex gap-12 overflow-x-auto pb-10 scrollbar-hide"
            style={{ scrollSnapType: "x mandatory" }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -12 }}
                  style={{ scrollSnapAlign: "start" }}
                  className="w-[340px] md:w-[520px] group relative overflow-hidden rounded-[2.5rem] bg-slate-800 border border-white/10 flex-shrink-0"
                >
                  {/* Image */}
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={`/${p.img}`}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 p-10 w-full">
                    <span className="inline-block px-3 py-1 mb-3 rounded-md bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
                      {p.cat}
                    </span>

                    <h3 className="text-3xl font-bold text-white mb-3">
                      {p.title}
                    </h3>

                    <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                      {p.desc}
                    </p>

                    <a
                      href={p.link}
                      className="inline-block px-6 py-2 bg-white/10 rounded-full text-sm font-bold text-white border border-white/20 hover:bg-white hover:text-black transition-all"
                    >
                      View Details
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
