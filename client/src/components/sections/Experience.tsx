import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Languages } from "lucide-react";
import { certifications, languages, milestones } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="py-32 relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-20 text-center font-display text-white"
      >
        Experience & <span className="text-secondary text-glow-cyan">Education</span>
      </motion.h2>

      <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
        {/* Animated glowing line background */}
        <div className="absolute top-0 bottom-0 left-[-1px] w-[2px] timeline-line hidden md:block" />

        <div className="space-y-16">
          {milestones.map((item, i) => {
            const KindIcon = item.kind === "work" ? Briefcase : GraduationCap;
            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-8 md:pl-16 flex flex-col md:flex-row md:items-start group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-[-6px] top-1.5 w-3 h-3 rounded-full bg-background border-2 border-primary group-hover:bg-primary group-hover:box-glow transition-all duration-300 z-10" />

                <div className="md:w-40 flex-shrink-0 mb-2 md:mb-0 md:pr-4">
                  <span className="text-primary font-display font-bold text-base leading-snug">{item.period}</span>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex-1 group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <KindIcon className="w-5 h-5 text-secondary flex-shrink-0" />
                    {item.role}
                  </h3>
                  <h4 className="text-secondary text-sm font-medium">{item.org}</h4>
                  {item.points.length > 0 && (
                    <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-primary">
                      {item.points.map((point) => (
                        <li key={point} className="text-muted-foreground text-sm leading-relaxed">{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" /> Training & Certifications
          </h3>
          <ul className="space-y-3">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <p className="text-sm text-white/90">{cert.name}</p>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass-panel rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Languages className="w-5 h-5 text-secondary" /> Languages
          </h3>
          <ul className="space-y-3">
            {languages.map((lang) => (
              <li key={lang.name} className="flex items-center justify-between text-sm">
                <span className="text-white/90">{lang.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/70">{lang.level}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
