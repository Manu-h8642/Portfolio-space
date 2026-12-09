import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { Code2, Database, Server } from "lucide-react";
import { highlights, profile, skills } from "@/data/profile";

const highlightIcons = {
  frontend: <Code2 className="w-8 h-8 text-primary mb-4" />,
  backend: <Server className="w-8 h-8 text-secondary mb-4" />,
  data: <Database className="w-8 h-8 text-primary mb-4" />,
};

export function About() {
  return (
    <section id="about" className="min-h-screen py-32 flex items-center relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">About <span className="text-secondary text-glow-cyan">Me</span></h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">{profile.summary}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <GlassCard className="h-full" glowColor={i === 1 ? "cyan" : "purple"}>
                {highlightIcons[item.key]}
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-8">
            Technical <span className="text-primary text-glow">Skills</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group) => (
              <div key={group.category} className="glass-panel rounded-2xl p-6">
                <h4 className="text-secondary text-sm font-semibold uppercase tracking-wider mb-4">{group.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
