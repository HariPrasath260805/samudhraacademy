import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Aarav Patel", role: "SDE @ Razorpay", quote: "I went from CRUD apps to shipping AI features in production. The mentor reviews were game-changing.", rating: 5 },
  { name: "Priya Iyer", role: "Frontend Eng @ Zoho", quote: "The Cursor + Copilot workflows alone were worth the program. I now ship a feature a day.", rating: 5 },
  { name: "Rahul Menon", role: "Founder, StackForge", quote: "I built my SaaS during the cohort. Real customers, real revenue, real mentorship.", rating: 5 },
  { name: "Sneha Krishnan", role: "Full Stack @ Freshworks", quote: "Best decision of my career. Got placed within 3 weeks of finishing.", rating: 5 },
  { name: "Karthik Ramesh", role: "Backend Eng @ Postman", quote: "The depth of backend modules is unreal — auth, queues, distributed systems, all hands-on.", rating: 5 },
  { name: "Divya Suresh", role: "AI Engineer @ startup", quote: "I had zero AI background. Now I build RAG agents and ship them weekly.", rating: 5 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            Student stories
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Loved by <span className="text-gradient">developers</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl p-6 glass hover:bg-foreground/[0.05] transition-all relative"
            >
              <Quote className="absolute top-4 right-4 h-6 w-6 text-primary/30" />
              <div className="flex items-center gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed text-sm">"{r.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center font-display text-white">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-medium text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
