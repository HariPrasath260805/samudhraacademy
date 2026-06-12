import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Courses } from "@/components/site/Courses";
import { AIFeatures } from "@/components/site/AIFeatures";
import { Projects } from "@/components/site/Projects";
import { WhyUs } from "@/components/site/WhyUs";
import { Testimonials } from "@/components/site/Testimonials";
import { Placement } from "@/components/site/Placement";
import { RoadmapGenerator } from "@/components/site/RoadmapGenerator";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Chatbot } from "@/components/site/Chatbot";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { CursorGlow } from "@/components/site/CursorGlow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NeuroCode Academy — Master Full Stack & AI Development" },
      { name: "description", content: "Premium AI-first software training in MERN, Full Stack, React, Node, Next.js and AI coding tools. Real projects, mentor support, placement." },
      { property: "og:title", content: "NeuroCode Academy — Master Full Stack & AI Development" },
      { property: "og:description", content: "Premium AI-first training in MERN, Full Stack, React, Node, Next.js and AI coding tools. Real projects. Placement support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Courses />
        <AIFeatures />
        <Projects />
        <WhyUs />
        <Testimonials />
        <Placement />
        <RoadmapGenerator />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <WhatsAppButton />
      <Toaster theme="dark" position="top-center" />
    </div>
  );
}
