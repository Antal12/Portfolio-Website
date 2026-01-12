"use client"

import { motion } from "framer-motion"
import { Award, ExternalLink, Calendar, CheckCircle, ShieldCheck } from "lucide-react"

export default function Certifications() {
  const certifications = [
    {
      title: "Python Programming",
      issuer: "Professional Certification", // Update with actual issuer (e.g., Coursera, Udemy)
      date: "2024",
      id: "PY-8829-GK",
      color: "from-blue-500/20 to-yellow-500/20",
      link: "/python-cert.pdf" // Ensure this file is in your public folder
    },
    {
      title: "Software Engineer Trainee",
      issuer: "Roamkaro Technology Pvt Ltd",
      date: "2025",
      id: "PMS-EXTRANET",
      color: "from-cyan-500/20 to-blue-500/20",
      link: "/experience-letter.pdf"
    },
    {
      title: "ASP.NET Core & C# Mastery",
      issuer: "Backend Development",
      date: "2025",
      id: "NET9-CORE",
      color: "from-purple-500/20 to-indigo-500/20",
      link: "/sde-cert.pdf" 
    },
    {
      title: "SQL & Database Design",
      issuer: "Microsoft SQL Server",
      date: "2024",
      id: "DB-MSSQL-20",
      color: "from-emerald-500/20 to-teal-500/20",
      link: "/sql-cert.pdf"
    }
  ]

  return (
    <section id="certifications" className="py-24 px-6 relative bg-slate-950">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Validation of technical expertise in Python and Enterprise Backend Development[cite: 30, 32].
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden glass-effect p-8 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-all"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-cyan-400 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <Award size={28} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {cert.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-y-2 gap-x-4">
                      <p className="text-slate-300 font-medium flex items-center gap-2">
                        <CheckCircle size={16} className="text-emerald-500" />
                        {cert.issuer}
                      </p>
                      <p className="text-slate-500 flex items-center gap-2 text-sm">
                        <Calendar size={14} />
                        {cert.date}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 mt-2">
                      <ShieldCheck size={12} className="text-cyan-500" />
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                        ID: {cert.id}
                      </span>
                    </div>
                  </div>
                </div>

                <motion.a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ rotate: 45, scale: 1.2 }}
                  className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white hover:bg-cyan-500 transition-all"
                >
                  <ExternalLink size={20} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}