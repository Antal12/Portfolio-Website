"use client"

import { motion } from "framer-motion"

export default function Experience({ experience }) {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 gradient-text"
        >
          Work Experience
        </motion.h2>

        <div className="space-y-12">
          {experience.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-border rounded-lg p-8 bg-surface/50 hover:bg-surface transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-text">{job.position}</h3>
                  <p className="text-accent font-semibold">{job.company}</p>
                </div>
                <span className="text-text-secondary text-sm px-3 py-1 bg-surface rounded-full">
                  {job.startDate} - {job.endDate}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-3">
                {job.highlights.map((highlight, i) => (
                  <li key={i} className="text-text-secondary flex gap-3">
                    <span className="text-accent mt-1">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
