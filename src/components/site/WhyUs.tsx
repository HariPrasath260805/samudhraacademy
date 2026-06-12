import { motion } from "motion/react";
import { Briefcase, Cpu, GraduationCap, Hammer, Rocket, Users } from "lucide-react";

const items = [
  { icon: Hammer, title: "Industry-Ready Curriculum", desc: "Co-designed with engineering leaders from product companies." },
  { icon: Rocket, title: "Real-World Projects", desc: "Ship 6–8 production-grade products end to end." },
  { icon: Cpu, title: "AI-First Learning", desc: "AI woven into every module — not just a side workshop." },
  { icon: Users, title: "1:1 Mentor Support", desc: "Weekly mentor sessions, code reviews, and pair programming." },
  { icon: Briefcase, title: "Placement Guidance", desc: "Resume, interview prep, referrals, and a hiring partner network." },
  { icon: GraduationCap, title: "Modern Toolchain", desc: "Cursor, Copilot, GitHub Actions, Vercel, Supabase, OpenAI." },
];

export function WhyUs() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            Why Choose Samudhra Academy - Best IT Training in Thoothukudi
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Best Coding Institute in , <span className="text-gradient">Tamil Nadu</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl p-6 glass flex items-start gap-4"
              >
                <div className="h-11 w-11 shrink-0 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">{it.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
