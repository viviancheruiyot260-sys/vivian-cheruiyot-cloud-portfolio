import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { CloudJourney } from './components/CloudJourney';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (hash !== '#resume-page' && hash.length > 1) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [hash]);

  const isResumePage = hash === '#resume-page';

  return (
    <div className="font-sans antialiased selection:bg-blue-200 selection:text-blue-900 dark:selection:bg-blue-900 dark:selection:text-blue-100">
      <Navbar />
      <main>
        {isResumePage ? (
          <div className="pt-20 min-h-screen">
            <Resume />
          </div>
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <CloudJourney />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
