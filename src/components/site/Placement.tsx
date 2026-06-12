import { motion } from "motion/react";
import { FileText, MessageSquare, Github, Linkedin, Wallet, Rocket } from "lucide-react";

const items = [
  { icon: FileText, title: "Resume Building", desc: "We build ATS-friendly resumes that get interviews at top companies." },
  { icon: MessageSquare, title: "Mock Interviews", desc: "Crack software job interviews in Tamil Nadu. Practice DSA, system design & HR rounds with real practitioners." },
  { icon: Github, title: "GitHub Optimization", desc: "Get noticed by recruiters hiring in Thoothukudi & Tamil Nadu. We make your GitHub repos stand out." },
  { icon: Linkedin, title: "LinkedIn Optimization", desc: "Get IT job offers in Tamil Nadu with a strong LinkedIn profile and outreach strategy." },
  { icon: Wallet, title: "Freelancing Guidance", desc: "Learn how to get freelance clients and earn as a developer from Thoothukudi." },
  { icon: Rocket, title: "Startup Project Mentoring", desc: "Have a startup idea? We help you build and launch your product in Tamil Nadu." },
];

export function Placement() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl glass-strong p-8 sm:p-12 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(0,255,255,0.45)]">
          <div className="grid lg:grid-cols-3 gap-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
                Placement Support - Samudhra Academy Thoothukudi
              </span>
              <h2 className="mt-3 text-4xl font-display font-bold leading-tight">
                Placement Support Across <span className="text-gradient">Tamil Nadu</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Samudhra Academy Thoothukudi provides end-to-end placement support —
                resume, interviews, referrals to 200+ hiring partners across Tamil Nadu.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-primary text-white font-medium shadow-glow"
              >
                Talk to a counsellor
              </a>
            </div>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {items.map((it, i) => {
                const Icon = it.icon;
                return (
                  <motion.div
                    key={it.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-xl p-4 glass flex gap-3"
                  >
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-foreground/5 grid place-items-center">
                      <Icon className="h-4.5 w-4.5 text-[var(--cyan)]" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{it.title}</div>
                      <p className="text-xs text-muted-foreground mt-0.5">{it.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
