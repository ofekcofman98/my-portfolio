import { MotionConfig } from "framer-motion";
import { Navbar } from "@/src/components/portfolio/Navbar";
import { Hero } from "@/src/components/portfolio/Hero";
import { About } from "@/src/components/portfolio/About";
import { TechStack } from "@/src/components/portfolio/TechStack";
import { Projects } from "@/src/components/portfolio/Projects";
import { Timeline } from "@/src/components/portfolio/Timeline";
import { Contact } from "@/src/components/portfolio/Contact";
import { experience, education } from "@/src/data/portfolio";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Timeline
        id="experience"
        title="Experience"
        icon="briefcase"
        background
        items={experience.map((exp) => ({
          id: exp.id,
          heading: exp.role,
          subheading: exp.company,
          period: exp.period,
          bullets: exp.bullets,
        }))}
      />
      <Timeline
        id="education"
        title="Education"
        icon="education"
        items={education.map((edu) => ({
          id: edu.id,
          heading: edu.degree,
          subheading: edu.institution,
          period: edu.period,
          bullets: [edu.description],
        }))}
      />
      <Contact />

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-line-subtle">
        <div className="max-w-6xl mx-auto text-center text-muted text-sm">
          <p>© {new Date().getFullYear()} Ofek Cofman. All rights reserved.</p>
        </div>
      </footer>
    </main>
    </MotionConfig>
  );
}
