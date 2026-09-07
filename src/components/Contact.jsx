"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2 } from "lucide-react"

export default function Contact() {
  const contactInfo = [
    { 
      icon: <Mail className="text-cyan-400" />, 
      label: "Email", 
      value: "gouravantalvines20@gmail.com", 
      link: "mailto:gouravantalvines20@gmail.com" 
    },
    { 
      icon: <Phone className="text-emerald-400" />, 
      label: "Phone", 
      value: "+91 9997592688", 
      link: "tel:+919997592688" 
    },
    { 
      icon: <MapPin className="text-pink-400" />, 
      label: "Location", 
      value: "Noida, Uttar Pradesh, India", 
      link: "#" 
    },
  ]

  const socials = [
    { 
      name: "Github",
      icon: <Github size={20} />, 
      link: "https://github.com/Antal12", 
      color: "hover:text-white hover:bg-white/10" 
    },
    { 
      name: "Linkedin",
      icon: <Linkedin size={20} />, 
      link: "https://linkedin.com/in/gourav-kumar-193b651b5/", 
      color: "hover:text-blue-500 hover:bg-blue-500/10" 
    },
    { 
      name: "Portfolio",
      icon: <Code2 size={20} />, 
      link: "#", 
      color: "hover:text-cyan-400 hover:bg-cyan-400/10" 
    },
  ]

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-slate-950">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Touch</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Looking for a .NET Full-Stack Developer to build scalable backend solutions? Let's discuss your next project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-white">Contact <span className="text-cyan-400">Information</span></h3>
            <p className="text-slate-400 leading-relaxed max-w-md">
              I'm available for Backend and Full-Stack developer roles. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, i) => (
                <a 
                  key={i} 
                  href={info.link}
                  className="group flex items-center gap-6 p-6 glass-effect rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all hover:scale-[1.02]"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-widest">{info.label}</p>
                    <p className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links Section */}
            <div className="pt-8">
              <p className="text-slate-500 font-bold mb-4 uppercase tracking-widest text-sm">Follow Me</p>
              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`w-12 h-12 glass-effect rounded-xl flex items-center justify-center text-slate-400 transition-all ${social.color} hover:scale-110 border border-white/5`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Modern Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-effect p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Full Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 text-white transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Email Address</label>
                  <input type="email" placeholder="email@example.com" className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 text-white transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Message</label>
                <textarea rows={5} placeholder="Hi Gourav, I'd like to talk about..." className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 text-white transition-colors resize-none"></textarea>
              </div>
              <motion.a
                href="https://wa.me/919997592688?text=Hi%20Gourav,%20I'd%20like%20to%20discuss%20a%20project." 
                target="_blank"
                className="w-full py-5 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-black rounded-2xl hover:shadow-[0_0_30px_rgba(34,197,255,0.3)] transition-all hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-3 group"
              >
                Schedule a Call
              </motion.a>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}