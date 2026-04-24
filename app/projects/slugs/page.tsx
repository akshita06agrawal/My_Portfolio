"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck, Layout, Server, Zap, Smartphone, Globe, Code } from "lucide-react";

// Dono projects ka data jisse page automatically banega
const projectsData: Record<string, any> = {
  "ecommerce": {
    title: "E-commerce Platform",
    subtitle: "Advanced dynamic UI with robust backend REST APIs and secure authentication.",
    buttons: [
      { text: "Live Demo", link: "#", primary: true },
      { text: "GitHub Code", link: "#", primary: false }
    ],
    features: [
      { icon: <Layout className="w-6 h-6 text-indigo-400" />, title: "Dynamic UI & Cart", desc: "Built responsive, dynamic UI featuring product listings, wishlist, and cart functionality." },
      { icon: <Server className="w-6 h-6 text-emerald-400" />, title: "REST APIs Integration", desc: "Integrated backend handling authentication, product management, and order processing." },
      { icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />, title: "Secure Authentication", desc: "Implemented secure user authentication system with JWT tokens and password encryption." }
    ],
    stats: [
      { value: "50+", label: "Test Users Served", color: "text-indigo-400" },
      { value: "100%", label: "Responsive Design", color: "text-emerald-400" },
      { value: "JWT", label: "Encrypted Security", color: "text-cyan-400" }
    ]
  },
  "discord-clone": {
    title: "Discord Clone",
    subtitle: "A pixel-perfect replication of the official Discord download page.",
    buttons: [
      { text: "View Page", link: "#", primary: true },
      { text: "Source Code", link: "#", primary: false }
    ],
    features: [
      { icon: <Globe className="w-6 h-6 text-indigo-400" />, title: "Pixel-Perfect Accuracy", desc: "Replicated the official Discord design with extreme attention to visual details." },
      { icon: <Smartphone className="w-6 h-6 text-emerald-400" />, title: "Fully Responsive", desc: "Engineered to work seamlessly with pixel-perfect accuracy across 3+ device breakpoints." },
      { icon: <Code className="w-6 h-6 text-cyan-400" />, title: "Advanced CSS Layouts", desc: "Demonstrated advanced CSS skills including Flexbox and Grid layouts in a production-ready scenario." }
    ],
    stats: [
      { value: "3+", label: "Device Breakpoints", color: "text-indigo-400" },
      { value: "100%", label: "Pixel Accuracy", color: "text-emerald-400" },
      { value: "CSS", label: "Flexbox & Grid", color: "text-cyan-400" }
    ]
  }
};

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  // Next.js 15+ ke liye params ko unwrap karna hota hai
  const resolvedParams = use(params);
  const project = projectsData[resolvedParams.slug];

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center text-white">Project not found</div>;
  }

  return (
    <main className="min-h-screen bg-[#0a0f18] text-slate-200 pb-20">
      {/* Navbar Area */}
      <nav className="w-full p-6 max-w-3xl mx-auto flex justify-between items-center">
        <div className="font-bold text-xl text-white tracking-tighter">AA.</div>
        <Link href="/" className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 mt-12 flex flex-col items-center">
        
        {/* Hero Section (Like your screenshot) */}
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-center mb-4">
          {project.title}
        </h1>
        <p className="text-center text-slate-400 max-w-xl text-lg mb-8 leading-relaxed">
          {project.subtitle}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mb-16">
          {project.buttons.map((btn: any, i: number) => (
            <a key={i} href={btn.link} target="_blank" rel="noopener noreferrer"
               className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                 btn.primary 
                 ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)]" 
                 : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
               }`}>
              {btn.text} {btn.primary && <ExternalLink className="w-4 h-4" />}
            </a>
          ))}
        </div>

        {/* Features Cards (Stacked vertically like the screenshot) */}
        <div className="w-full flex flex-col gap-6 mb-20">
          {project.features.map((feat: any, i: number) => (
            <div key={i} className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-start hover:border-white/20 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats Section (Vertical centered stats) */}
        <div className="flex flex-col items-center gap-12 mb-20">
          {project.stats.map((stat: any, i: number) => (
            <div key={i} className="text-center">
              <div className={`text-4xl md:text-5xl font-black mb-2 ${stat.color}`}>{stat.value}</div>
              <div className="text-slate-500 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action Box */}
        <div className="w-full p-10 rounded-3xl bg-gradient-to-br from-indigo-900/50 to-cyan-900/20 border border-indigo-500/30 text-center flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Explore the Code?</h2>
          <p className="text-indigo-200/70 max-w-md mb-8">
            Dive into the architecture and see how I built this project from the ground up.
          </p>
          <a href="#" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all">
            View on GitHub
          </a>
        </div>
        
      </div>
    </main>
  );
}