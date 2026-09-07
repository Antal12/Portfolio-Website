"use client"

import { motion } from "framer-motion"

export default function Experience() {
  const experiences = [
    {
      title: "Software Engineer — Full-Stack Developer",
      company: "Roamkaro Technology Pvt. Ltd., Noida",
      date: "July 2025 – August 2026",
      project: "Enterprise Property Management System (PMS), Booking Engine & CRM",
      tech: ["ASP.NET Core 9", "C#", "SQL Server", "EF Core", "Razor MVC", "AJAX", "JavaScript"],
      points: [
        "Developed backend modules for a hotel PMS and Booking Engine across 8+ workflows—room availability, reservations, walk-in booking, check-in/check-out, billing, CRM enquiry, and F&B room-service—using ASP.NET Core and C#.",
        "Designed and normalized SQL Server schemas for inventory, reservations, room allocation, billing, CRM enquiries, and guest data, enforcing referential integrity and efficient access.",
        "Implemented SQL transactions, stored procedures, and indexing to handle high-concurrency booking requests, prevent overbooking, and maintain data consistency.",
        "Built and integrated RESTful Web APIs with Razor MVC / AJAX views for availability checks, rate updates, enquiry handling, room-service orders, billing, and booking operations.",
        "Delivered an end-to-end walk-in reservation and billing flow with define-rate modal, tax/GST calculation, discounts, add-on services, and payment collection.",
        "Optimized data access using EF Core, LINQ query tuning, DTO mapping, Repository Pattern, and non-clustered indexes to reduce query latency.",
        "Hardened APIs with server-side validation, structured error handling, and role-based access control (RBAC) across PMS, Extranet, F&B, and CRM workflows."
      ]
    }
  ]

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-black mb-16 text-white text-center">
        Work <span className="text-cyan-400">Experience</span>
      </h2>

      <div className="grid gap-8">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group glass-effect p-10 rounded-3xl border border-white/5 hover:border-cyan-500/40 transition-all"
          >
            <span className="text-cyan-500 font-mono text-sm">
              {exp.date}
            </span>

            <h3 className="text-2xl font-bold mt-2 group-hover:text-cyan-400 transition-colors">
              {exp.title}
            </h3>

            <p className="text-slate-400 mb-2">
              {exp.company}
            </p>

            <p className="text-emerald-400 font-semibold mb-4 text-sm uppercase tracking-wider">
              {exp.project}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {exp.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono bg-slate-800/60 text-cyan-400 rounded-md border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Bullet Points */}
            <ul className="space-y-3 mt-4">
              {exp.points.map((point, idx) => (
                <li key={idx} className="text-slate-400 leading-relaxed flex gap-3">
                  <span className="text-cyan-400 font-bold mt-1">▸</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}