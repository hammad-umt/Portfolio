import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import StickyWhatsapp from "@/components/StickyWhatsapp";
import ScrollFade from "@/components/ui/AnimateOnScroll";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-blue-100 selection:text-blue-900 font-sans">
      <Navbar />

      <main>
        <HeroSection />

        <ScrollFade>
          <AboutMe />
        </ScrollFade>

        <ScrollFade>
          <Skills />
        </ScrollFade>

        <ScrollFade>
          <Experience />
        </ScrollFade>

        <ScrollFade>
          <Projects />
        </ScrollFade>

        <ScrollFade>
          <Education />
        </ScrollFade>
      </main>

      <Contact />
      <StickyWhatsapp />
    </div>
  );
}
