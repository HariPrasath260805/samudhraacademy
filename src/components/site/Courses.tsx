import { motion } from "motion/react";
import {
  Code2, Server, Layers, Sparkles, Atom, Boxes, Triangle, Bot, ArrowRight,
} from "lucide-react";

const courses = [
  { icon: Layers, title: "MERN Stack Mastery", duration: "16 weeks", level: "Intermediate", tools: ["MongoDB", "Express", "React", "Node"], projects: 6 },
  { icon: Code2, title: "Frontend Pro", duration: "10 weeks", level: "Beginner-friendly", tools: ["React", "TypeScript", "Tailwind"], projects: 5 },
  { icon: Server, title: "Backend Engineering", duration: "12 weeks", level: "Intermediate", tools: ["Node", "Express", "PostgreSQL"], projects: 5 },
  { icon: Sparkles, title: "Full Stack + AI", duration: "20 weeks", level: "Advanced", tools: ["MERN", "OpenAI", "LangChain"], projects: 8, featured: true },
  { icon: Atom, title: "React.js Deep Dive", duration: "8 weeks", level: "All levels", tools: ["React 19", "Hooks", "Suspense"], projects: 4 },
  { icon: Boxes, title: "Node.js Engineering", duration: "8 weeks", level: "Intermediate", tools: ["Node", "Streams", "Auth"], projects: 4 },
  { icon: Triangle, title: "Next.js for Production", duration: "10 weeks", level: "Intermediate", tools: ["Next.js", "Edge", "RSC"], projects: 5 },
  { icon: Bot, title: "AI Tools for Developers", duration: "6 weeks", level: "All levels", tools: ["Cursor", "Copilot", "Prompting"], projects: 3 },
];

export function Courses() {
  return (
    <section id="courses" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            Samudhra Academy Courses - Thoothukudi
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Full Stack & AI Courses in <span className="text-gradient">Tamil Nadu</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join Thoothukudi's best coding institute. Learn MERN Stack, React,
            Node.js, Next.js & AI Tools. Build real projects, get mentored by
            experts & land your dream IT job in <br /> Tamil Nadu.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`group relative rounded-2xl p-6 glass hover:bg-foreground/[0.05] transition-all hover:-translate-y-1 ${c.featured ? "ring-1 ring-primary/40" : ""
                  }`}
              >
                {c.featured && (
                  <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-gradient-primary text-white font-medium">
                    Flagship
                  </span>
                )}
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow mb-4">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg">{c.title}</h3>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{c.duration}</span>
                  <span>·</span>
                  <span>{c.level}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[11px] rounded-md bg-foreground/5 text-foreground/80 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {c.projects} live projects
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-[var(--cyan)] transition-colors"
                  >
                    Enroll
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
