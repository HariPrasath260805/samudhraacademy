import { motion } from "motion/react";
import { ArrowRight, PlayCircle, Sparkles, Star } from "lucide-react";
import heroGlow from "@/assets/hero-glow.jpg";
import aiAnimation from "@/assets/Ai animation.mp4";
import { FaWhatsapp } from "react-icons/fa";

const stack = ["React.Js", "Node.Js", "MongoDB", "Next.JS", "TypeScript", "AI Tools"];

export function Hero() {
  return (
    <section className="relative pt-36 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <video
        src={aiAnimation}
        aria-hidden
        muted
        autoPlay
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none dark:hidden"
      />
      <img
        src={heroGlow}
        alt=""
        aria-hidden
        width={1536}
        height={1024}
        className="absolute inset-0 object-cover w-full h-full opacity-40 pointer-events-none mix-blend-screen hidden dark:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[var(--cyan)]" />
              <span>Top Rated IT Courses in  Tamil Nadu · AI-First · Enroll Now 2026</span>
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Full Stack & AI 
              <br />
              Courses in{" "}
              <span className="text-gradient animate-gradient">Thoothukudi</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Thoothukudi's top-rated coding institute. Learn MERN Stack, React,
              Node.js & AI Tools with real projects. Get hired in 90 days with
              95% placement support across Tamil Nadu.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-primary text-white font-medium shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Enroll Now
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass hover:bg-foreground/10 transition-all font-medium"
              >
                <PlayCircle className="h-5 w-5 text-[var(--cyan)]" />
                Book Free Demo
              </a>
              <a
                href="https://wa.me/917339470191?text=Hi%2C%20I%27d%20like%20to%20know%20about%20your%20courses"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass hover:bg-foreground/10 transition-all font-medium"
              >
                <FaWhatsapp className="h-5 w-5 text-green-400" />
                WhatsApp
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-9 w-9 rounded-full border-2 border-background bg-gradient-to-br from-primary to-[var(--cyan)]"
                    style={{ filter: `hue-rotate(${i * 30}deg)` }}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm font-medium">4.9/5</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Trusted by 12,000+ learners worldwide
                </p>
              </div>
            </div>
          </motion.div>

          {/* Code editor mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" />

            <div className="relative glass-strong rounded-2xl shadow-card overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-foreground/[0.03]">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">
                  ~/projects/ai-app.tsx
                </span>
              </div>
              <pre className="p-5 text-[13px] leading-relaxed font-mono overflow-x-auto">
                {`import { useAI } from "@/hooks/use-ai";

`}<span className="text-[var(--cyan)]">export default function</span>{` `}<span className="text-violet-300">Assistant</span>{`() {
  `}<span className="text-[var(--cyan)]">const</span>{` { ask, loading } = `}<span className="text-violet-300">useAI</span>{`();

  `}<span className="text-[var(--cyan)]">return</span>{` (
    <`}<span className="text-pink-300">Chat</span>{`
      `}<span className="text-yellow-200">onSubmit</span>{`={(q) => `}<span className="text-violet-300">ask</span>{`(q)}
      `}<span className="text-yellow-200">model</span>{`=`}<span className="text-emerald-300">"gemini-3-flash"</span>{`
      `}<span className="text-yellow-200">streaming</span>
                {`    />
  );
}`}
              </pre>
              <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-foreground/[0.03]">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                  AI Copilot active
                </div>
                <span className="text-xs font-mono text-muted-foreground">main · ✓ 0 errors</span>
              </div>
            </div>

            {/* floating chips */}
            <div className="absolute -top-6 -right-4 glass-strong rounded-xl px-3 py-2 animate-float text-xs font-mono">
              <span className="text-[var(--cyan)]">npm</span> create app
            </div>
            <div className="absolute -bottom-4 -left-4 glass-strong rounded-xl px-3 py-2 animate-float text-xs flex items-center gap-2" style={{ animationDelay: "1s" }}>
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI generated tests
            </div>
          </motion.div>
        </div>

        {/* tech stack ticker */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs uppercase tracking-widest text-muted-foreground mr-2">
            Stack you'll master
          </span>
          {stack.map((s) => (
            <span
              key={s}
              className="px-4 py-1.5 text-sm rounded-full glass font-mono text-foreground/80"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
