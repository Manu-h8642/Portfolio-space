import { motion } from "framer-motion";

const milestones = [
  { year: "2024", role: "Senior Frontend Engineer", company: "CyberDyne Systems", desc: "Led the migration of legacy dashboards to React Three Fiber, improving render performance by 300%." },
  { year: "2022", role: "Fullstack Developer", company: "Neon Corp", desc: "Architected real-time collaboration tools using Node.js and WebSockets for over 50k active users." },
  { year: "2020", role: "UI/UX Developer", company: "Starlight Agency", desc: "Designed and implemented award-winning marketing sites using GSAP and Framer Motion." },
];

export function Experience() {
  return (
    <section className="py-32 relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <motion.h2 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-20 text-center font-display text-white"
      >
        System <span className="text-secondary text-glow-cyan">Timeline</span>
      </motion.h2>

      <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
        {/* Animated glowing line background */}
        <div className="absolute top-0 bottom-0 left-[-1px] w-[2px] timeline-line hidden md:block" />

        <div className="space-y-16">
          {milestones.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-8 md:pl-16 flex flex-col md:flex-row md:items-start group"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-[-6px] top-1.5 w-3 h-3 rounded-full bg-background border-2 border-primary group-hover:bg-primary group-hover:box-glow transition-all duration-300 z-10" />
              
              <div className="md:w-32 flex-shrink-0 mb-2 md:mb-0">
                <span className="text-primary font-display font-bold text-xl">{item.year}</span>
              </div>
              
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex-1 group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                <h4 className="text-secondary text-sm font-medium mb-3">{item.company}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
