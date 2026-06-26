import { useEffect, useRef, useState } from 'react';
import { Download, Apple, Play, Check, Star, Smartphone, Bell, Map, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const APP_URL = 'https://github.com/nkleyn25/App-PetTrack/releases/tag/PetTrack';

const features = [
  'Monitoreo GPS en tiempo real',
  'Reservas programadas o inmediatas',
  'Video en vivo durante paseos',
  'Calificaciones y reseñas verificadas',
  'Historial completo de rutas y paseos',
  'Alertas y notificaciones push',
  'Pago seguro integrado',
  'Botón de emergencia 24/7',
  'Perfil de mascota con historial médico',
  'Chat con el cuidador en tiempo real',
];

const steps = [
  {
    number: '01',
    title: 'Descarga la App',
    description: 'Disponible para Android. Instala PetTrack y regístrate en menos de 2 minutos.',
    icon: Download,
  },
  {
    number: '02',
    title: 'Registra a tu Mascota',
    description: 'Crea el perfil de tu mascota: nombre, raza, edad, foto y condiciones especiales.',
    icon: Smartphone,
  },
  {
    number: '03',
    title: 'Elige un Cuidador',
    description: 'Selecciona entre cuidadores certificados y verificados según su calificación y zona.',
    icon: Star,
  },
  {
    number: '04',
    title: 'Monitorea en Vivo',
    description: 'Sigue el paseo con GPS en tiempo real y recibe fotos y notificaciones.',
    icon: Map,
  },
];

export default function AppSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="app"
      ref={sectionRef}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #0f172a 100%)',
      }}
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border border-orange-500/20">
            <Smartphone className="w-4 h-4" />
            Nuestra Aplicación Móvil
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Todo el control en tu{' '}
            <span className="text-[#F97316]">celular</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Descarga PetTrack y gestiona el cuidado de tu mascota desde cualquier lugar.
            Tecnología GPS, video en vivo y cuidadores certificados al alcance de tu mano.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`flex justify-center transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-r from-orange-500/25 to-teal-500/25 rounded-3xl blur-2xl" />
              <img
                src="/images/app-gps.jpg"
                alt="PetTrack App GPS"
                className="relative w-64 sm:w-72 lg:w-80 rounded-3xl shadow-2xl border border-white/10"
              />
              <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-3 shadow-lg animate-pulse">
                <Bell className="w-5 h-5" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-gray-800 rounded-xl px-4 py-2.5 shadow-xl text-xs font-bold flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <div>
                  <div className="font-bold text-gray-900">4.9 / 5.0</div>
                  <div className="text-gray-500 font-normal">+200 reseñas</div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`space-y-8 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <h3 className="text-2xl font-bold text-white">
              Funciones diseñadas para tu tranquilidad
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-gray-300 group"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500/40 transition-colors">
                    <Check className="w-3.5 h-3.5 text-teal-400" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-sm text-gray-400 font-medium">
                Descarga PetTrack ahora:
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                    <Apple className="w-5 h-5 mr-2" />
                    App Store
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                    <Play className="w-5 h-5 mr-2" />
                    Google Play
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 font-semibold px-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 mr-2" />
                    GitHub Release
                  </a>
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                * Descarga directa desde GitHub Releases. Apk disponible para Android.
              </p>
            </div>
          </div>
        </div>

        <div
          className={`mt-20 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-xl font-bold text-white text-center mb-10">
            ¿Cómo funciona PetTrack?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-1"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold text-white/10 group-hover:text-[#F97316]/30 transition-colors">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center group-hover:bg-orange-500/30 transition-colors">
                    <step.icon className="w-5 h-5 text-[#F97316]" />
                  </div>
                </div>
                <h4 className="text-white font-semibold mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-16 text-center transition-all duration-700 delay-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-primary hover:opacity-90 text-white font-bold px-10 py-4 rounded-2xl shadow-xl shadow-orange-500/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 text-lg"
          >
            <PawPrint className="w-6 h-6" />
            Descargar PetTrack Gratis
          </a>
        </div>
      </div>
    </section>
  );
}

function PawPrint({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C9.8 2 8 3.8 8 6s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm-5 6c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm10 0c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3zm-5 5c-3.9 0-8 2-8 5v1h16v-1c0-3-4.1-5-8-5z"/>
    </svg>
  );
}
