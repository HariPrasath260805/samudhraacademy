import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import Chat from "@/assets/Chat.jpeg";
import ChatBot from "@/assets/ChatBot.jpeg";
import DashBoard from "@/assets/DashBoard.jpeg";
import Ecommerce from "@/assets/Ecommerce.jpeg";
import Portfolio from "@/assets/Portfolio.jpeg";
import Saas from "@/assets/Saas.jpeg";

const projects = [
  { title: "Ecommerce Platform", desc: "Full Shopify-grade storefront with cart, checkout, and admin.", stack: ["Next.js", "Stripe", "MongoDB"], gradient: "from-violet-500 to-fuchsia-500", imgSrc: Ecommerce },
  { title: "AI Chatbot App", desc: "Streaming chat with tools, memory, and multi-model routing.", stack: ["React.js", "OpenAI", "Edge"], gradient: "from-cyan-400 to-blue-600", imgSrc: ChatBot },
  { title: "Admin Dashboard", desc: "Analytics dashboard with charts, RBAC, and audit logs.", stack: ["React.js", "Node.js", "PostgreSQL"], gradient: "from-emerald-400 to-teal-600", imgSrc: DashBoard },
  { title: "SaaS Application", desc: "Multi-tenant SaaS with billing, teams, and webhooks.", stack: ["Next.js", "Stripe", "Auth.js"], gradient: "from-orange-400 to-pink-500", imgSrc: Saas },
  { title: "Portfolio System", desc: "CMS-driven portfolios with animations and SEO out of the box.", stack: ["React.js", "MDX", "TypeScript"], gradient: "from-indigo-500 to-purple-600", imgSrc: Portfolio },
  { title: "Real-time Chat App", desc: "WhatsApp-style messenger with presence and media uploads.", stack: ["Node.js", "Sockets", "S3"], gradient: "from-rose-400 to-red-600", imgSrc: Chat },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
              Showcase
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
              Real <span className="text-gradient">live projects</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg">
              You graduate with a portfolio of products real users touch — not
              tutorials.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-2xl glass overflow-hidden hover:-translate-y-1 transition-all"
            >
              <div className={`relative h-44 overflow-hidden`}>
                <img
                  src={p.imgSrc}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-display font-bold text-3xl text-white/90 mix-blend-overlay">
                    {p.title.split(" ")[0]}
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="px-2 py-0.5 text-[11px] rounded-md bg-foreground/5 font-mono text-foreground/80">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <a href="#" className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs rounded-lg glass hover:bg-foreground/10 transition">
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                  <a href="#" className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs rounded-lg bg-gradient-primary text-white">
                    <ExternalLink className="h-3.5 w-3.5" /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
