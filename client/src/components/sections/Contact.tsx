import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useCreateMessage } from "@/hooks/use-messages";
import { GlassCard } from "../ui/glass-card";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactInput = z.infer<typeof contactSchema>;

export function Contact() {
  const { mutateAsync: sendMessage, isPending } = useCreateMessage();
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    }
  });

  const onSubmit = async (data: ContactInput) => {
    try {
      setErrorMsg("");
      await sendMessage(data);
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to process message.");
    }
  };

  return (
    <section className="min-h-screen py-32 flex items-center justify-center relative z-10 px-4 w-full">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-4">Initialize <span className="text-primary text-glow">Link</span></h2>
          <p className="text-muted-foreground">Ready to build something extraordinary? Transmit a message directly to my console.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard tilt={false} className="p-8 md:p-10">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Transmission Successful</h3>
                <p className="text-muted-foreground">Your message has been received. I will respond shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-sm text-secondary hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Entity Name</label>
                    <input
                      {...form.register("name")}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.name && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Return Node (Email)</label>
                    <input
                      {...form.register("email")}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="john@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Data Payload (Message)</label>
                  <textarea
                    {...form.register("message")}
                    rows={5}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Describe your project requirements..."
                  />
                  {form.formState.errors.message && (
                    <p className="text-destructive text-xs mt-1">{form.formState.errors.message.message}</p>
                  )}
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full relative group overflow-hidden rounded-xl px-6 py-4 bg-primary text-white font-bold tracking-wide transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:hover:scale-100 box-glow"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  <span className="relative flex items-center justify-center gap-2">
                    {isPending ? (
                      <>Processing <Loader2 className="w-5 h-5 animate-spin" /></>
                    ) : (
                      <>Transmit Data <Send className="w-5 h-5" /></>
                    )}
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
