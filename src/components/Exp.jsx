import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      title: "Software Engineer Trainee",
      company: "Roamkaro Technology Pvt Ltd, Noida",
      date: "July 2025 – Present",
      desc: "Working on a Property Management System (PMS – Extranet Module). Built scalable REST APIs using ASP.NET Core 9 and Entity Framework Core. Integrated MVC Razor views with backend logic, form validations, routing, and session management. Designed and optimized SQL Server databases, implemented LINQ queries and stored procedures, and ensured data integrity and performance. Integrated APIs with frontend using Razor + JavaScript/AJAX, maintaining smooth data flow and responsive UI. Used Git, Postman, and AWS DevOps tools to support CI/CD and production workflows."
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-16 text-white">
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

            <p className="text-slate-400 mb-4">
              {exp.company}
            </p>

            <p className="text-slate-500 leading-relaxed">
              {exp.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
