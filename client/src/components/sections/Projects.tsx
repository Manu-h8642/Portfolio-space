import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import {
  BarChart3,
  Building2,
  MessageCircle,
  MessageSquareText,
  Network,
  PhoneCall,
  ShoppingBag,
  Store,
  type LucideIcon,
} from "lucide-react";
import { academicProjects, professionalProjects, type Project, type ProjectIcon } from "@/data/profile";

const icons: Record<ProjectIcon, LucideIcon> = {
  voice: PhoneCall,
  chat: MessageCircle,
  business: Building2,
  sms: MessageSquareText,
  iot: BarChart3,
  network: Network,
  store: Store,
  shop: ShoppingBag,
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = icons[project.icon];
  const color = index % 2 === 0 ? "purple" : "cyan";

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.2 }}
    >
      <GlassCard glowColor={color} className="flex flex-col h-full">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${
              color === "purple" ? "bg-primary/10 border-primary/30 text-primary" : "bg-secondary/10 border-secondary/30 text-secondary"
            }`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-display leading-tight">{project.title}</h3>
            <p className="text-sm text-white/60">{project.subtitle}</p>
          </div>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{project.desc}</p>

        {project.note && (
          <p className="text-xs font-medium text-secondary mb-4">{project.note}</p>
        )}

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-white/70">
              {tag}
            </span>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="min-h-screen py-32 relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display">Professional <span className="text-primary text-glow">Projects</span></h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Enterprise communication, IoT and protocol analysis platforms I build and maintain at Prudent.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {professionalProjects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl md:text-3xl font-bold font-display text-white mt-24 mb-10 text-center"
      >
        Academic <span className="text-secondary text-glow-cyan">Projects</span>
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {academicProjects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
