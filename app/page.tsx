
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobilePortfolio from "./components/MobilePortfolio";

export default function Home() {
  return (
    <>
      {/* Mobile version */}
      <div className="lg:hidden">
        <Navbar />
        <MobilePortfolio />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </div>

      {/* Desktop version */}
      <div className="desktop-portfolio hidden lg:block">
        <Navbar />

        <div id="home" data-nav-section="home" className="scroll-mt-24">
          <Hero />
        </div>

        <div id="about" data-nav-section="about" className="scroll-mt-24">
          <About />
        </div>

        <div id="experience" data-nav-section="experience" className="scroll-mt-24">
          <Experience />
        </div>

        <div id="skills" data-nav-section="skills" className="scroll-mt-24">
          <Skills />
        </div>

        <div id="projects" data-nav-section="projects" className="scroll-mt-24">
          <Projects />
        </div>

        <div id="certifications" data-nav-section="certifications" className="scroll-mt-24">
          <Certifications />
        </div>

        <div id="contact" data-nav-section="contact" className="scroll-mt-24">
          <Contact />
        </div>

        <Footer />
      </div>
    </>
  );
}
