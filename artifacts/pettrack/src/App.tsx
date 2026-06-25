import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Servicios from './sections/Servicios';
import Zonas from './sections/Zonas';
import AppSection from './sections/AppSection';
import SobreNosotros from './sections/SobreNosotros';
import Footer from './sections/Footer';
import Legal, { type LegalSection } from './sections/Legal';

function App() {
  const [legalSection, setLegalSection] = useState<LegalSection>(null);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#terminos') setLegalSection('terminos');
      else if (hash === '#privacidad') setLegalSection('privacidad');
      else if (hash === '#cookies') setLegalSection('cookies');
      else if (hash === '#datos') setLegalSection('datos');
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const closeLegal = () => {
    setLegalSection(null);
    if (window.history.pushState) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Zonas />
        <AppSection />
        <SobreNosotros />
      </main>
      <Footer />
      <Legal section={legalSection} onClose={closeLegal} />
      <Toaster />
    </div>
  );
}

export default App;
