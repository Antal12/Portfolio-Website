"use client"

import { motion } from "framer-motion"
import { Send, Sparkles } from "lucide-react"

export default function GetInTouch() {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-slate-950">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-effect p-12 md:p-20 rounded-[3.5rem] border border-white/10 text-center"
        >
          {/* Icon */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block p-4 bg-cyan-500/10 rounded-2xl text-cyan-400 mb-8"
          >
            <Sparkles size={32} />
          </motion.div>

          <h2 className="text-4xl md:text-7xl font-black mb-6 tracking-tight text-white">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Work Together?
            </span>
          </h2>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            I'm a Backend-focused .NET Full-Stack Developer with hands-on experience in building
            enterprise web applications, RESTful APIs, and AI-powered automation systems.  
            Let's discuss how I can help bring your ideas to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {/* Email CTA */}
            <motion.a
              href="mailto:gouravantalvines20@gmail.com?subject=Project%20Discussion&body=Hi%20Gourav,%20I%20would%20like%20to%20discuss%20a%20project."
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-white text-slate-950 font-black rounded-2xl hover:bg-cyan-400 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] flex items-center gap-3"
            >
              Contact Me <Send size={20} />
            </motion.a>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/919997592688?text=Hi%20Gourav,%20I'd%20like%20to%20discuss%20a%20development%20opportunity."
              target="_blank"
              className="text-white font-bold hover:text-cyan-400 transition-colors border-b-2 border-white/10 hover:border-cyan-400 pb-1"
            >
              Schedule a Call
            </motion.a>
          </div>

          {/* Info Grid */}
          <div className="mt-16 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">
                Location
              </p>
              <p className="text-white font-medium">Noida, Uttar Pradesh</p>
            </div>

            <div>
              <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">
                Email
              </p>
              <p className="text-white font-medium">gouravantalvines20@gmail.com</p>
            </div>

            <div>
              <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">
                LinkedIn
              </p>
              <a
                href="https://linkedin.com/in/gourav-kumar-193b651b5/"
                target="_blank"
                className="text-white font-medium hover:text-cyan-400"
              >
                View Profile
              </a>
            </div>

            <div>
              <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">
                Availability
              </p>
              <p className="text-emerald-400 font-medium">Open to Opportunities</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}