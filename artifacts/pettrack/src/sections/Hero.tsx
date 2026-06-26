import { useEffect, useRef } from 'react';
import { MapPin, Shield, Clock, Star, ChevronDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const APP_URL = 'https://github.com/nkleyn25/App-PetTrack/releases/tag/PetTrack';

export default function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;
      const scrollY = window.scrollY;
      imageRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: MapPin, label: 'Zonas de Quito', value: '3 sectores' },
    { icon: Shield, label: 'Cuidadores Certificados', value: '100% Verificados' },
    { icon: Clock, label: 'Monitoreo', value: '24/7 GPS' },
    { icon: Star, label: 'Calificación', value: '4.9/5' },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src="/images/hero-paseo.jpg"
          alt="Paseo de perro en Quito"
          className="w-full h-full object-cover scale-110 transition-transform will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/55 to-gray-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-gray-900/30" />
      </div>

      <div className="absolute top-24 right-16 w-80 h-80 bg-orange-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 left-16 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-36 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">Disponible en Quito, Ecuador</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
              El cuidado que tu{' '}
              <span className="text-[#F97316]">mascota</span>{' '}
              se merece, con{' '}
              <span className="text-[#2DD4BF]">tecnología</span>{' '}
              de confianza
            </h1>

            <p className="text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">
              Conectamos dueños de mascotas con paseadores y cuidadores certificados en Quito.
              Monitoreo GPS en tiempo real, reservas digitales y máxima seguridad para tu compañero.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-primary hover:opacity-90 text-white font-bold px-8 py-6 text-lg shadow-xl shadow-orange-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-1"
              >
                <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                  <Download className="w-5 h-5 mr-2" />
                  Descargar PetTrack
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-6 text-lg hover:bg-white/20 hover:border-white/50 transition-all duration-300"
              >
                <a href="#servicios">
                  <MapPin className="w-5 h-5 mr-2" />
                  Ver Servicios
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 text-center hover:bg-white/15 transition-colors duration-300"
                >
                  <stat.icon className="w-5 h-5 text-[#F97316] mx-auto mb-2" />
                  <div className="text-white font-bold text-sm">{stat.value}</div>
                  <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-400/30 to-teal-400/30 rounded-3xl blur-2xl" />
              <img
                src="/images/app-mockup.jpg"
                alt="App PetTrack - GPS en tiempo real"
                className="relative w-72 xl:w-80 drop-shadow-2xl animate-float rounded-3xl"
              />
              <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold rounded-full px-3 py-1.5 shadow-lg">
                GPS Live
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#servicios" className="flex flex-col items-center text-white/60 hover:text-white transition-colors">
          <span className="text-xs mb-2 font-medium">Descubre más</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
