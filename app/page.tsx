import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

import SectionNavigator from "@/components/SectionNavigator";
import SectionSeparator from "@/components/SectionSeparator";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navigation />
      <SectionNavigator />
      <main>
        <Hero />
        <SectionSeparator />

        <ScrollReveal>
          <About />
        </ScrollReveal>

        <SectionSeparator />

        <ScrollReveal>
          <Experience />
        </ScrollReveal>

        <SectionSeparator />

        <ScrollReveal>
          <Education />
        </ScrollReveal>

        <SectionSeparator />

        <ScrollReveal>
          <Projects />
        </ScrollReveal>

        <SectionSeparator />

        <ScrollReveal>
          <Skills />
        </ScrollReveal>

        <SectionSeparator />

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <footer className="border-t border-[#1a1a1a] py-16 px-6 md:px-12 relative z-10 bg-[#0f0f0f]">
        <div className="max-w-[1200px] mx-auto text-center text-base text-[var(--text-tertiary)]">
          <p>© 2026 Wisnu Widya Pradana. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
