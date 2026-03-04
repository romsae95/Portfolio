import { useEffect } from 'react';
import Lenis from 'lenis';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import Contact from './components/Contact';
import './index.css';

function App() {
  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-neutral-950 text-white overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center py-24 relative"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-t from-violet-600/10 to-transparent rounded-full blur-3xl" />
        </div>
        <Contact />
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Alif Haiqal. Built with passion and precision.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
