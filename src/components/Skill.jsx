"use client"

import { motion } from "framer-motion"

export default function Skill() {
  const skills = {
    "Languages": [
      "C#",
      "SQL / T-SQL",
      "JavaScript (ES6+)",
      "Python",
      "C++"
    ],
    ".NET & Backend": [
      "ASP.NET Core 8/9",
      ".NET Core",
      "ASP.NET MVC",
      "Razor Pages",
      "RESTful Web API",
      "Entity Framework Core",
      "LINQ",
      "Dapper",
      "Dependency Injection",
      "Middleware",
      "Async/Await"
    ],
    "Architecture & Design": [
      "Clean Architecture",
      "MVC",
      "Repository Pattern",
      "SOLID Principles",
      "DTO Mapping",
      "Microservices"
    ],
    "Databases": [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Stored Procedures",
      "Indexing",
      "Transactions",
      "Query Optimization",
      "pgvector"
    ],
    "Frontend": [
      "React.js",
      "Razor Views",
      "JavaScript",
      "AJAX",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI"
    ],
    "Security": [
      "JWT Authentication",
      "RBAC",
      "OAuth 2.0",
      "API Key Auth",
      "OWASP Top 10"
    ],
    "Cloud & DevOps": [
      "Azure DevOps",
      "Docker",
      "Git",
      "CI/CD Pipelines",
      "AWS (basics)"
    ],
    "Python & AI": [
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "Microsoft Semantic Kernel",
      "OpenAI / Gemini API",
      "AWS Bedrock",
      "LLM Intent Routing"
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