import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { GlassCard } from "../ui/glass-card";
import { Send, Mail, Github, Linkedin, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { profile } from "@/data/profile";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactInput = z.infer<typeof contactSchema>;

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "linkedin.com/in/manu-h-7009a6298", href: profile.linkedin },
  { icon: Github, label: "github.com/Manu-h8642", href: profile.github },
];

const inputClass =
  "w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all";

export function Contact() {
  const [isOpened, setIsOpened] = useState(false);

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  // There is no backend: open the visitor's email client with the message pre-filled.
  const onSubmit = (data: ContactInput) => {
    const subject = `Portfolio enquiry from ${data.name}`;
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsOpened(true);
    form.reset();
  };

  return (
    <section id="contact" className="min-h-screen py-32 flex items-center justify-center relative z-10 px-4 w-full">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-4">Get In <span className="text-primary text-glow">Touch</span></h2>
          <p className="text-muted-foreground">
            Open to full-stack and frontend roles and collaborations. Reach out directly or send a message below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {contactLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-sm text-white/80 hover:text-secondary hover:border-secondary/50 transition-colors"
            >
              <Icon className="w-4 h-4" /> {label}
            </a>
          ))}
          <span className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-sm text-white/60">
            <MapPin className="w-4 h-4" /> {profile.location}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard tilt={false} className="p-8 md:p-10">
            {isOpened ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Your email app should now be open</h3>
                <p className="text-muted-foreground">
                  Press send there to deliver the message. If nothing opened, email me at{" "}
                  <a href={`mailto:${profile.email}`} className="text-secondary hover:underline">{profile.email}</a>.
                </p>
                <button onClick={() => setIsOpened(false)} className="mt-8 text-sm text-secondary hover:underline">
                  Write another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Name</label>
                    <input {...form.register("name")} className={inputClass} placeholder="Your name" />
                    {form.formState.errors.name && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Email</label>
                    <input {...form.register("email")} className={inputClass} placeholder="you@example.com" />
                    {form.formState.errors.email && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Message</label>
                  <textarea
                    {...form.register("message")}
                    rows={5}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell me about the role or project..."
                  />
                  {form.formState.errors.message && (
                    <p className="text-destructive text-xs mt-1">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full relative group overflow-hidden rounded-xl px-6 py-4 bg-primary text-white font-bold tracking-wide transition-all hover:scale-[1.02] active:scale-95 box-glow"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  <span className="relative flex items-center justify-center gap-2">
                    Send Message <Send className="w-5 h-5" />
                  </span>
                </button>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
