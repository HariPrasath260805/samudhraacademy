import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { toast } from "sonner";
import { FaWhatsapp } from "react-icons/fa";

const socials = [
  {
    icon: Github,
    href: "https://github.com/yourusername",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/yourprofile",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/yourprofile",
    label: "Instagram",
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/917339470191?text=Hi%2C%20I%27d%20like%20to%20know%20about%20your%20courses",
    label: "WhatsApp",
  },
];

export function Contact() {
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! Our counsellor will reach out within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[var(--cyan)] font-medium">
              Contact Samudhra Academy - Thoothukudi, Tamil Nadu
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-display font-bold leading-tight">
              Join Samudhra Academy <span className="text-gradient">Thoothukudi</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Enroll in Best Coding Institute Thoothukudi — Tamil Nadu's leading coding institute.
              MERN Stack, Full Stack & AI courses with 95% placement support across Tamil Nadu.
            </p>

            <div className="mt-8 space-y-4">
              <Info icon={Mail} label="samudhratechsolutions@gmail.com" />
              <Info icon={Phone} label="+91 7339470191" />
              <Info icon={MapPin} label="Thoothukudi · TamilNadu · Online (Global)" />
            </div>

            {/*<div className="mt-8 flex items-center gap-3">
              {[Github, Linkedin, Twitter, Instagram ,FaWhatsapp].map((Icon, i) => (
                <a
                  key={i}
                  href="https://wa.me/917339470191?text=Hi%2C%20I%27d%20like%20to%20know%20about%20your%20courses"
                  target="_blank"
                  className="h-10 w-10 rounded-xl glass grid place-items-center hover:bg-gradient-primary transition-all"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>*/}
            <div className="mt-8 flex items-center gap-3">
              {socials.map((social, i) => {
                const Icon = social.icon;

                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    aria-label={social.label}
                    className={`h-10 w-10 rounded-xl glass grid place-items-center hover:bg-gradient-primary transition-all`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <form onSubmit={submit} className="glass-strong rounded-3xl p-6 sm:p-8 space-y-4">
            <Field label="Full name" name="name" placeholder="Ada Lovelace" required />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
              <Field label="Phone" name="phone" type="tel" placeholder="+91 ..." required />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Interested in
              </label>
              <select
                name="course"
                required
                className="mt-1.5 w-full px-4 py-3 rounded-xl glass bg-transparent text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option className="bg-[var(--surface)]">MERN Stack Mastery</option>
                <option className="bg-[var(--surface)]">Full Stack + AI (Flagship)</option>
                <option className="bg-[var(--surface)]">Frontend Pro</option>
                <option className="bg-[var(--surface)]">Backend Engineering</option>
                <option className="bg-[var(--surface)]">AI Tools for Developers</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your goals…"
                className="mt-1.5 w-full px-4 py-3 rounded-xl glass bg-transparent text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-primary text-white font-medium shadow-glow hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {loading ? "Sending…" : "Get a free counselling call"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Info({ icon: Icon, label }: { icon: typeof Mail; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl glass grid place-items-center">
        <Icon className="h-4 w-4 text-[var(--cyan)]" />
      </div>
      <span className="text-foreground/90">{label}</span>
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        {...rest}
        className="mt-1.5 w-full px-4 py-3 rounded-xl glass bg-transparent text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
