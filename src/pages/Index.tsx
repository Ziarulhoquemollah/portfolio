import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="relative min-h-screen cosmic-gradient">
      {/* Starfield */}
      <div className="stars-bg" />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-body text-sm text-muted-foreground">
            © 2025 Ziarul Hoque Mollah. Engineered with passion.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
