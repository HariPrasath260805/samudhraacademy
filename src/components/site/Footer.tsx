import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <img src="/src/assets/sts.jpg" alt="Samudhra Academy Thoothukudi Tamil Nadu" className="h-9 w-9 rounded-xl" />
              </div>
              <div>
                <div className="font-display font-bold">Samudhra Academy</div>
                <div className="text-[10px] text-muted-foreground tracking-widest uppercase">
                  Thoothukudi, Tamil Nadu
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Samudhra Academy - Leading coding institute in Thoothukudi, Tamil Nadu.
              MERN Stack, Full Stack & AI courses with 95% placement support.
            </p>
          </div>

          <FooterCol title="Courses" links={["MERN Stack", "Full Stack + AI", "Frontend", "Backend", "Next.js", "AI Tools"]} />
          <FooterCol title="Resources" links={["Roadmaps", "Live Projects", "Blog", "Mentors", "Placements", "Scholarships"]} />
          <FooterCol title="Company" links={["About", "Careers", "Contact", "Privacy", "Terms", "Refund Policy"]} />
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Samudhra Academy - Samudhra Tech Solutions, Thoothukudi. All rights reserved.</p>
          <p>Built with <a href="https://samudhratechsolutions.biz" className="text-primary" target="_blank" rel="noopener noreferrer">Samudhra Tech Solutions</a>.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="font-display font-semibold mb-4">{title}</div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
