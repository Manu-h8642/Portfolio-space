import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center relative z-10 px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md text-primary font-medium text-sm uppercase tracking-wider"
        >
          {profile.title} · {profile.subtitle}
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-display">
          <span className="block text-white">Hi, I'm</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary via-[#b66dff] to-secondary text-glow pb-2">
            {profile.name}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
          {profile.tagline}
        </p>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/60">
          <MapPin className="w-4 h-4 text-secondary" /> {profile.location}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold box-glow transition-transform hover:scale-105"
          >
            <Mail className="w-4 h-4" /> Get in touch
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-white hover:border-secondary/60 hover:text-secondary transition-colors"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md text-white hover:border-secondary/60 hover:text-secondary transition-colors"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mt-6"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest mt-6">Scroll to explore</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
