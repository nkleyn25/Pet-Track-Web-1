import { useState, useEffect } from 'react';
import { Menu, X, PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';

const APP_URL = 'https://github.com/nkleyn25/App-PetTrack/releases/tag/PetTrack';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Zonas', href: '#zonas' },
  { label: 'App', href: '#app' },
  { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-soft border-b border-orange-100/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <img
                src="/images/pettrack-logo.jpg"
                alt="PetTrack"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <span className={`text-xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>
              Pet<span className="text-[#F97316]">Track</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-orange-50 hover:text-[#F97316] ${
                  isScrolled ? 'text-gray-600' : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              className="hidden sm:flex bg-gradient-primary hover:opacity-90 text-white font-semibold px-6 shadow-lg shadow-orange-200/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-200/60 hover:-translate-y-0.5"
            >
              <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                <PawPrint className="w-4 h-4 mr-2" />
                Descargar App
              </a>
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-orange-50 hover:text-[#F97316] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="w-full mt-3 bg-gradient-primary hover:opacity-90 text-white font-semibold">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                <PawPrint className="w-4 h-4 mr-2" />
                Descargar App
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
