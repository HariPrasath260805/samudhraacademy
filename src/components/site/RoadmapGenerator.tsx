import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, CheckCircle2, Loader2 } from "lucide-react";

type Track = "Beginner" | "Frontend" | "Backend" | "Full Stack" | "AI Developer";

const ROADMAPS: Record<Track, { weeks: string; skills: string[]; projects: string[]; careers: string[] }> = {
  Beginner: {
    weeks: "0 → 12 weeks",
    skills: ["HTML/CSS fundamentals", "JavaScript ES2024", "Git & GitHub", "Responsive design", "Intro to React"],
    projects: ["Personal portfolio", "Weather app", "Todo with auth"],
    careers: ["Junior Web Developer", "Frontend Intern", "Freelance starter"],
  },
  Frontend: {
    weeks: "8 → 16 weeks",
    skills: ["React 19 + TS", "State management", "Tailwind & design systems", "Testing", "Animations with Motion"],
    projects: ["SaaS dashboard", "E-commerce frontend", "Animated marketing site"],
    careers: ["Frontend Engineer", "UI Engineer", "Design Engineer"],
  },
  Backend: {
    weeks: "10 → 18 weeks",
    skills: ["Node & Express", "PostgreSQL / Mongo", "Auth & sessions", "Queues & caching", "API design"],
    projects: ["Stripe-powered SaaS API", "Realtime chat backend", "Multi-tenant CRM"],
    careers: ["Backend Engineer", "Platform Engineer", "API Developer"],
  },
  "Full Stack": {
    weeks: "16 → 24 weeks",
    skills: ["MERN end-to-end", "Next.js + RSC", "Auth, payments, storage", "Deployments & CI", "Observability"],
    projects: ["AI-powered SaaS", "Social platform", "Marketplace MVP"],
    careers: ["Full Stack Engineer", "Product Engineer", "Founding Engineer"],
  },
  "AI Developer": {
    weeks: "12 → 20 weeks",
    skills: ["Prompt engineering", "OpenAI / Gemini APIs", "RAG & embeddings", "Agents & tools", "Eval loops"],
    projects: ["RAG chatbot", "AI sales assistant", "Multi-agent workflow"],
    careers: ["AI Engineer", "Applied AI Developer", "AI Product Engineer"],
  },
};

const tracks: Track[] = ["Beginner", "Frontend", "Backend", "Full Stack", "AI Developer"];

export function RoadmapGenerator() {
  const [track, setTrack] = useState<Track >("Beginner");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Track >("Beginner");

  const generate = (t: Track) => {
    setTrack(t);
    setLoading(true);
    setResult(track);
    setTimeout(() => {
      setResult(t);
      setLoading(false);
    }, 900);
  };

  const data = result ? ROADMAPS[result] : null;

  return (
    <section id="roadmap" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            AI Roadmap Generator
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Your <span className="text-gradient">personal learning path</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pick a track. We generate a roadmap, the skills, projects, and the
            roles you'll qualify for.
          </p>
        </div>

        <div className="rounded-3xl glass-strong p-6 sm:p-10 bg-slate-900/80 backdrop-blur-xl border border-white/10 shadow-[0_0_60px_rgba(0,255,255,0.12)]">
          <div className="flex flex-wrap gap-2 justify-center">
            {tracks.map((t) => (
              <button
                key={t}
                onClick={() => generate(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  track === t
                    ? "bg-gradient-primary text-white shadow-glow"
                    : "glass hover:bg-foreground/10"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[260px]">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-muted-foreground"
                >
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  <p className="mt-3 text-sm">Generating your roadmap…</p>
                </motion.div>
              )}
              {!loading && data && result && (
                <motion.div
                  key={result}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  <Block title="Skills to master" items={data.skills} accent />
                  <Block title="Projects to build" items={data.projects} />
                  <Block title="Career outcomes" items={data.careers} />
                  <div className="md:col-span-3 flex items-center justify-between flex-wrap gap-3 pt-2">
                    <div className="text-sm text-muted-foreground">
                      Estimated timeline:{" "}
                      <span className="text-foreground font-medium">{data.weeks}</span>
                    </div>
                    <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-primary text-white text-sm font-medium shadow-glow">
                      <Sparkles className="h-4 w-4" />
                      Start this track
                    </a>
                  </div>
                </motion.div>
              )}
              {!loading && !data && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-muted-foreground py-16 text-sm"
                >
                  Select a track above to generate your personalised roadmap.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className="rounded-2xl p-5 bg-white/5 border border-white/10 backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/10 transition-all">
      <h3 className={`font-display font-semibold ${accent ? "text-gradient" : ""}`}>{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((s) => (
          <li key={s} className="flex items-start gap-2 text-sm text-foreground/90">
            <CheckCircle2 className="h-4 w-4 text-[var(--cyan)] shrink-0 mt-0.5" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
