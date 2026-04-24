"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, Mail, Phone, MapPin, Download, Code2, Shield, Layout, Server, Database } from "lucide-react";
import Link from "next/link"; // <-- Added for page routing

const DATA = {
  skills: [
    { cat: "Programming", items: ["Python", "C++", "SQL"], icon: <Code2 className="w-5 h-5 text-indigo-400" /> },
    { cat: "Frontend", items: ["HTML", "CSS", "React.js", "Tailwind CSS"], icon: <Layout className="w-5 h-5 text-cyan-400" /> },
    { cat: "Backend & DB", items: ["Node.js", "Express.js", "MongoDB"], icon: <Server className="w-5 h-5 text-emerald-400" /> },
    { cat: "Tools & Core", items: ["Git", "GitHub", "DBMS", "DSA", "OOPs"], icon: <Database className="w-5 h-5 text-fuchsia-400" /> },
  ]
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [expandedExp, setExpandedExp] = useState<number | null>(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400"
            >
              AA
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeInOut" }}
              className="h-1 mt-6 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen px-6 py-24 mx-auto max-w-6xl flex flex-col gap-32 relative z-10">
        
        {/* HERO SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1.8, duration: 0.8 }}
          className="flex flex-col items-center text-center pt-12 md:pt-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Available for Opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Akshita <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Agrawal</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mb-10">
            Full Stack Developer 
            {/* Engineer specializing in  */}
            {/* <span className="text-white">MERN stack</span> */}
            {/* ,<span className="text-white">Python</span>, and scalable architecture. */}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#experience" className="px-8 py-4 text-sm font-semibold text-white bg-indigo-600 rounded-full hover:bg-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)]">
              View Experience
            </a>
            {/* <a href="#" className="px-8 py-4 text-sm font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all backdrop-blur-md flex items-center gap-2">
              <Download className="w-4 h-4" /> Download Resume
            </a> */}
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-slate-400 text-sm">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Jaipur</span>
            <span className="flex items-center gap-2"><Mail className="w-4 h-4"/> agrawalakshita0605@gmail.com</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4"/> +91-8562045727</span>
            <a href="https://www.linkedin.com/in/akshita-agrawal06/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors"><ExternalLink className="w-4 h-4"/> LinkedIn</a>
          </div>
        </motion.section>

        {/* TOP IMPACT HIGHLIGHTS */}
        <motion.section 
           initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
           className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: "Supported Users", value: "100+", desc: "Role-based Auth System" },
            { label: "UI Components", value: "10+", desc: "Mobile-first Architecture" },
            { label: "Academic Record", value: "9.6", desc: "CGPA in B.Tech CS" }
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-indigo-500/50 transition-colors">
              <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-indigo-400 font-medium">{stat.label}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.desc}</div>
            </div>
          ))}
        </motion.section>

        {/* EXPERIENCE / INTERNSHIPS */}
        <motion.section id="experience" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Shield className="text-indigo-400" /> Professional Experience
          </h2>
          <div className="flex flex-col gap-4">
            {[
              { 
                company: "Aryan InfoMatrix Pvt. Ltd.", location: "Jaipur", date: "June 2025 – July 2025", 
                bullets: ["Developed MERN-stack applications utilizing React.js frontend and MongoDB database", "Implemented secure user authentication and role-based authorization for 100+ users."] 
              },
              { 
                company: "Upflairs Pvt. Ltd.", location: "Jaipur", date: "July 2024 – Aug 2024", 
                bullets: ["Built 10+ responsive UI components using HTML and CSS with mobile-first approach.", "Engineered CSS layouts optimized for 5+ screen sizes ensuring cross-device compatibility."] 
              }
            ].map((exp, idx) => (
              <div key={idx} className="overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <button 
                  onClick={() => setExpandedExp(expandedExp === idx ? null : idx)}
                  className="w-full p-6 flex flex-col md:flex-row md:items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                    <p className="text-indigo-400 text-sm mt-1">Intern • {exp.location}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 md:mt-0 text-slate-400">
                    <span className="text-sm border border-slate-700 rounded-full px-3 py-1">{exp.date}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${expandedExp === idx ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {expandedExp === idx && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="p-6 pt-0 border-t border-white/5">
                        <ul className="space-y-3 mt-4">
                          {exp.bullets.map((b, i) => (
                            <li key={i} className="flex gap-3 text-slate-300 leading-relaxed">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.section>

        {/* PROJECTS */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Layout className="text-cyan-400" /> Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "E-commerce Platform", date: "June 2025 - July 2025", 
                link: "/projects/ecommerce", // <-- Automatically done for you
                stack: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
                bullets: ["Built responsive UI with product listings, wishlist, and cart for 50+ test users.", "Integrated REST APIs for auth, products, and order processing.", "Implemented JWT token auth and password encryption."]
              },
              {
                title: "Discord Clone", date: "July 2024 - Aug 2024", 
                link: "/projects/discord-clone", // <-- Automatically done for you
                stack: ["HTML", "CSS", "Flexbox", "Grid"],
                bullets: ["Replicated official Discord download page with pixel-perfect accuracy.", "Responsive across 3+ device breakpoints.", "Demonstrated advanced CSS layouts in a production-ready scenario."]
              }
            ].map((proj, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-md flex flex-col h-full hover:border-cyan-500/30 transition-colors">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{proj.title}</h3>
                    <span className="text-xs text-slate-400">{proj.date}</span>
                  </div>
                  {/* <-- Automatically updated to Link tag for you --> */}
                  {/* <Link href={proj.link} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors cursor-pointer">
                    <ExternalLink className="w-4 h-4 text-cyan-400" />
                  </Link> */}
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.stack.map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium text-cyan-300 bg-cyan-950/50 border border-cyan-800/50 rounded-full">{tech}</span>
                  ))}
                </div>
                <ul className="space-y-3 flex-grow">
                  {proj.bullets.map((b, i) => (
                    <li key={i} className="text-sm text-slate-300 flex gap-3">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-500 shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-white mb-8">Technical Arsenal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA.skills.map((skillGroup, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  {skillGroup.icon}
                  <h3 className="font-semibold text-white">{skillGroup.cat}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map(item => (
                    <span key={item} className="text-sm px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-300">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-6 rounded-2xl bg-white/5 border border-white/10">
             <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Soft Skills & Communication</h3>
             <div className="flex flex-wrap gap-3">
               {["Problem-Solving", "Time Management", "Quick learner", "Communication", "Team Collaboration"].map(ss => (
                 <span key={ss} className="text-sm text-slate-300 bg-black/20 px-4 py-2 rounded-full">{ss}</span>
               ))}
             </div>
          </div>
        </motion.section>

        {/* EDUCATION & CERTIFICATIONS */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="grid md:grid-cols-2 gap-12 border-t border-white/10 pt-16">
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Education</h2>
            <div className="relative pl-6 border-l border-slate-800 space-y-10">
              {[
                { deg: "B.Tech in Computer Science", inst: "Poornima Institute of Engineering & Technology", date: "Sep 2023 – Present", score: "CGPA: 9.6/10.0" },
                { deg: "Senior Secondary Certificate", inst: "Singhvi School of Studies, Chhabra", date: "May 2023", score: "92.20%" },
                { deg: "Secondary Certificate", inst: "Singhvi School of Studies, Chhabra", date: "July 2021", score: "89.67%" }
              ].map((ed, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-[#0a0f18]" />
                  <h3 className="text-lg font-bold text-white">{ed.deg}</h3>
                  <p className="text-slate-400 mt-1">{ed.inst}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="text-indigo-400">{ed.date}</span>
                    <span className="text-emerald-400 font-medium">{ed.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Certifications</h2>
            <div className="space-y-4">
              {[
                { title: "NPTEL (2025-2026): OOPS, DSA using Java, Incubation & Entrepreneurship, German I, DBMS" },
                { title: "Oracle (2025): Generative AI" },
                { title: "Google Cloud Career Launchpad (2026): Generative AI Leader Track" },
                { title: "Deloitte (2026): Data Analytics Job Simulation" }
              ].map((cert, i) => (
                <div key={i} className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex justify-between items-center">
                  <p className="text-slate-300 text-sm leading-relaxed">{cert.title}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>
    </>
  );
}