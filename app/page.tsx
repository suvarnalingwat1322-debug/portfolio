import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { Experience } from '../sections/Experience';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 text-center border-t border-white/10 mt-12 glass">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Suvarna Lingwat. Designed & Built with Next.js & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}
