"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export default function Project() {
  const [searchTerm, setSearchTerm] = useState("")

  const projects = [
    {
      title: "Smart PayBridge",
      cat: "UPI & Payment Automation System",
      tech: ".NET 9, ASP.NET Core Web API, C#, React.js, SQL Server, Hangfire, Playwright, JWT",
      img: "smartpaybridge.jpg",
      desc: "Payment-automation platform with ASP.NET Core APIs, a React dashboard, SQL Server ledger, and Hangfire background jobs for transaction tracking and reconciliation. Features Playwright headless automation, UTR reconciliation logic, JWT/RBAC security, and idempotency checks.",
      link: "#"
    },
    {
      title: "AI SaaS & Agent Automation",
      cat: "AI Workflow Platform",
      tech: "ASP.NET Core, C#, FastAPI, Python, PostgreSQL, SQL Server, Semantic Kernel, OpenAI/Gemini, AWS Bedrock, Docker",
      img: "aiagent.jpg",
      desc: "AI-assistant workflows for hotel booking, clinic appointments, and marketing automation using LLM intent routing. Built ClinicVoice AI appointment agent with Hinglish intent handling, doctor availability checks, slot selection, and human handoff. Implemented semantic search with PostgreSQL pgvector.",
      link: "#"
    },
    {
      title: "Enterprise PMS & Booking Engine",
      cat: "Hotel Property Management System",
      tech: "ASP.NET Core 9, C#, SQL Server, EF Core, Razor MVC, AJAX, JavaScript",
      img: "pms.jpg",
      desc: "Enterprise-level Property Management System built at Roamkaro Technology. Covers 8+ workflows including room availability, reservations, walk-in booking, check-in/check-out, billing, CRM enquiry, and F&B room-service with RBAC, SQL transactions, and stored procedures.",
      link: "#"
    }
  ]

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tech.toLowerCase().includes(searchTerm.toLowerCase())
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
              placeholder="Search projects by name or tech..."
              className="w-full px-6 py-3 rounded-2xl bg-slate-800/80 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Grid Layout (Removed Horizontal Scroll) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -12 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-slate-800 border border-white/10 flex flex-col"
              >
                {/* Image */}
                <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                  <img
                    src={`/${p.img}`}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.style.display = "none"
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <span className="inline-block px-3 py-1 mb-3 rounded-md bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
                    {p.cat}
                  </span>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {p.title}
                  </h3>

                  <p className="text-slate-400 text-sm mb-4 leading-relaxed flex-grow">
                    {p.desc}
                  </p>

                  <p className="text-emerald-400 text-xs font-mono mb-5 leading-relaxed">
                    <span className="text-slate-500">Tech Stack:</span><br/>
                    {p.tech}
                  </p>

                  <button 
                    onClick={(e) => e.preventDefault()}
                    className="self-start px-6 py-2 bg-white/10 rounded-full text-sm font-bold text-white border border-white/20 hover:bg-white hover:text-black transition-all"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}