import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Project Nebula",
    desc: "A decentralized AI workflow visualizer built with React Flow, R3F, and WebSockets for real-time collaboration.",
    tags: ["React", "Three.js", "WebSockets"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop", // abstract 3d art
    color: "purple" as const
  },
  {
    title: "Quantum Dashboard",
    desc: "High-frequency trading analytics interface with sub-millisecond updates and custom WebGL charting components.",
    tags: ["TypeScript", "WebGL", "Rust"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop", // retro tech
    color: "cyan" as const
  },
  {
    title: "Echo Protocol",
    desc: "A headless CMS designed for 3D spatial content, allowing editors to place text in 3D scenes without code.",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop", // dark geometric
    color: "purple" as const
  }
];

export function Projects() {
  return (
    <section className="min-h-screen py-32 relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display">Featured <span className="text-primary text-glow">Constructs</span></h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
          >
            <GlassCard glowColor={project.color} className="flex flex-col h-full p-0">
              <div className="relative h-48 overflow-hidden rounded-t-2xl border-b border-white/10 group-hover:border-primary/30 transition-colors">
                {/* project cover abstract 3d */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-60 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] to-transparent" />
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-2 font-display">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a href="#" className="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm text-white hover:text-secondary transition-colors">
                    <Github className="w-4 h-4" /> Source
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
