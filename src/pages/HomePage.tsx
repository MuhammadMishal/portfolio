import { About } from "@/sections/About";
import { CompetitiveProgramming } from "@/sections/CompetitiveProgramming";
import { Contact } from "@/sections/Contact";
import { GithubActivity } from "@/sections/GithubActivity";
import { Hero } from "@/sections/Hero";
import { Learning } from "@/sections/Learning";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";

export function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Learning />
        <Projects />
        <CompetitiveProgramming />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
