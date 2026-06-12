import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How long are the courses?", a: "Tracks range from 6 weeks (focused) to 24 weeks (Full Stack + AI). Pick what fits your goal." },
  { q: "What are the fees?", a: "Please contact Samudhra's Academy at +91 7339470191 for detailed information." },
  { q: "Do you provide placement support?", a: "Yes — resume reviews, mock interviews, GitHub & LinkedIn audits, and referrals to our 200+ hiring partners." },
  { q: "Are classes online or offline?", a: "Both. Live online cohorts every month, plus offline labs at our Chennai and Bengaluru campuses." },
  { q: "Which AI tools do you cover?", a: "OpenAI APIs, Cursor, GitHub Copilot, Claude, LangChain, embeddings/RAG, agents, and prompt engineering." },
  { q: "Will I get a certificate?", a: "Yes — an industry-recognized completion certificate plus a verified project portfolio." },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
            FAQ
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold">
            Questions, <span className="text-gradient">answered</span>
          </h2>
        </div>

        <div className=" rounded-3xl p-3 sm:p-5 bg-slate-900/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,255,255,0.12)]">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-white/10 px-2">
                <AccordionTrigger className="text-left px-4 py-5 hover:no-underline hover:text-blue-500 transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground leading-relaxed px-4">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
