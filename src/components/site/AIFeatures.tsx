import { motion } from "motion/react";
import { Wand2, GitBranch, Terminal, BugPlay, Brain, Plug } from "lucide-react";

const features = [
  { icon: Wand2, title: "AI-Assisted Coding", desc: "Pair-program with frontier models in your editor — write production code 5x faster." },
  { icon: Brain, title: "Prompt Engineering", desc: "Master prompt design, eval loops, and patterns that ship to real products." },
  { icon: GitBranch, title: "GitHub Copilot Mastery", desc: "Workflows, chat ops, and code review automations used by top engineering teams." },
  { icon: Terminal, title: "Cursor AI Workflows", desc: "Compose, refactor, and ship features inside an agentic IDE the right way." },
  { icon: BugPlay, title: "AI Debugging", desc: "Find, explain, and fix complex bugs with models — without losing engineering rigor." },
  { icon: Plug, title: "Real-World AI Integration", desc: "OpenAI, embeddings, RAG, agents — ship AI features customers actually use." },
];

export function AIFeatures() {
  return (
    <section id="ai-features" className="relative py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            AI-first learning -  Best IT Course Thoothukudi
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Code, ship, and think <span className="text-gradient">with AI</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Best AI coding course in Thoothukudi. Learn AI-assisted coding,
            prompt engineering & real-world AI integration used by top IT companies in Tamil Nadu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group rounded-2xl p-6 glass hover:bg-foreground/[0.05] transition-all"
              >
                <div className="h-12 w-12 rounded-xl glass grid place-items-center mb-4 group-hover:bg-gradient-primary transition-all">
                  <Icon className="h-5 w-5 text-[var(--cyan)] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
