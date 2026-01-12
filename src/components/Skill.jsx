"use client"

import { motion } from "framer-motion"

export default function Skill() {
  const skills = {
    Backend: [
      "C#",
      "ASP.NET Core",
      "Entity Framework Core",
      "RESTful APIs",
      "LINQ",
      "MVC Architecture",
      "Clean Architecture",
      "JWT Authentication"
    ],
    Frontend: [
      "HTML",
      "CSS",
      "JavaScript",
      "Razor Views",
      "Tailwind CSS",
      "Bootstrap",
      "React (Basic)"
    ],
    Database: [
      "SQL Server",
      "MySQL",
      "Stored Procedures",
      "Database Design",
      "Indexing & Optimization"
    ],
    Tools: [
      "Git",
      "GitHub",
      "Postman",
      "Docker",
      "Azure DevOps",
      "AWS DevOps",
      "CI/CD"
    ]
  }

  return (
    <section id="skill" className="py-24 px-6 bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black mb-16 text-center text-white">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-effect rounded-3xl p-8 border border-white/5 hover:border-cyan-500/40 transition-all"
            >
              <h3 className="text-xl font-black mb-6 text-cyan-400">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {items.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.08 }}
                    className="px-5 py-2 rounded-xl bg-slate-800/60 text-white text-sm font-semibold border border-white/5 hover:border-cyan-400 hover:text-cyan-400 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
