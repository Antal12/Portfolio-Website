"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award, Calendar, MapPin, BookOpen } from "lucide-react"

export default function Certifications() {
  const education = [
    {
      title: "B.Tech, Computer Science & Engineering",
      institution: "Raj Kumar Goel Institute of Technology",
      location: "Ghaziabad, Uttar Pradesh",
      date: "2021 – 2025",
      grade: "CGPA: 7.2",
      color: "from-cyan-500/20 to-emerald-500/20",
      icon: <GraduationCap size={28} />
    },
    {
      title: "Intermediate (PCM), CBSE",
      institution: "D V A Public School",
      location: "Muzaffarnagar, Uttar Pradesh",
      date: "2018 – 2020",
      grade: "CGPA: 8.7",
      color: "from-purple-500/20 to-indigo-500/20",
      icon: <BookOpen size={28} />
    }
  ]

  return (
    <section id="certifications" className="py-24 px-6 relative bg-slate-950">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Background</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Academic foundation supporting my journey in software engineering and full-stack development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden glass-effect p-8 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-all"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-cyan-400 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {edu.icon}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {edu.title}
                    </h3>
                    
                    <p className="text-slate-300 font-medium">
                      {edu.institution}
                    </p>

                    <div className="flex flex-wrap gap-y-2 gap-x-4">
                      <p className="text-slate-500 flex items-center gap-2 text-sm">
                        <MapPin size={14} />
                        {edu.location}
                      </p>
                      <p className="text-slate-500 flex items-center gap-2 text-sm">
                        <Calendar size={14} />
                        {edu.date}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 mt-2">
                      <Award size={12} className="text-emerald-400" />
                      <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}