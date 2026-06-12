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
import { Chatbot } from "./components/site/Chatbot";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { CursorGlow } from "@/components/site/CursorGlow";
import { ThemeProvider } from "@/components/site/ThemeProvider";
<meta name="keywords" content="Best IT Company Thoothukudi, coding course Thoothukudi, MERN Stack course Tamil Nadu, Full Stack course Thoothukudi, IT training Thoothukudi, web development course Thoothukudi, placement guaranteed course Tamil Nadu, Best coding institute Thoothukudi, Tuticorin coding class, AI tools course Tamil Nadu" />

export default function App() {
  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}
