import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { Code2, Cpu, Globe } from "lucide-react";

export function About() {
  return (
    <section className="min-h-screen py-32 flex items-center relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display">Emerging From<br/><span className="text-secondary text-glow-cyan">The Cloud</span></h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            I specialize in crafting high-performance, visually stunning web applications. Merging creative 3D concepts with robust engineering to deliver unforgettable user journeys.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: <Globe className="w-8 h-8 text-primary mb-4" />,
              title: "Immersive Web",
              desc: "Building WebGL experiences with React Three Fiber to tell cinematic stories right in the browser."
            },
            {
              icon: <Code2 className="w-8 h-8 text-secondary mb-4" />,
              title: "Frontend Engineering",
              desc: "Developing scalable, interactive architectures using React, Next.js, and modern state management."
            },
            {
              icon: <Cpu className="w-8 h-8 text-primary mb-4" />,
              title: "Backend Systems",
              desc: "Designing secure, high-throughput APIs and databases with Node.js, Drizzle ORM, and PostgreSQL."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <GlassCard className="h-full" glowColor={i === 1 ? "cyan" : "purple"}>
                {item.icon}
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
