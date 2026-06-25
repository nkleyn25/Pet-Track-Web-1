import { useEffect, useRef, useState } from 'react';
import { Download, Apple, Play, Check, Star, Smartphone, Bell, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  'Monitoreo GPS en tiempo real',
  'Reservas programadas o inmediatas',
  'Video en vivo durante paseos',
  'Calificaciones y reseñas',
  'Historial de rutas y paseos',
  'Alertas y notificaciones',
  'Pago seguro integrado',
  'Soporte 24/7',
];

const steps = [
  {
    number: '01',
    title: 'Descarga la App',
    description: 'Disponible para iOS y Android. Regístrate en menos de 2 minutos.',
    icon: Download,
  },
  {
    number: '02',
    title: 'Registra a tu Mascota',
    description: 'Crea el perfil de tu mascota con datos, foto y necesidades especiales.',
    icon: Smartphone,
  },
  {
    number: '03',
    title: 'Elige un Cuidador',
    description: 'Selecciona entre cuidadores certificados según calificaciones y proximidad.',
    icon: Star,
  },
  {
    number: '04',
    title: 'Monitorea en Vivo',
    description: 'Sigue el paseo en tiempo real con GPS y recibe notificaciones.',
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
      className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border border-orange-500/20">
            <Smartphone className="w-4 h-4" />
            Nuestra App
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Todo el control en tu{' '}
            <span className="text-[#F97316]">celular</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Descarga PetTrack y gestiona el cuidado de tu mascota desde cualquier lugar.
            Tecnología de punta para tu tranquilidad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`flex justify-center transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-orange-500/20 to-teal-500/20 rounded-3xl blur-2xl" />
              <img
                src="/images/app-gps.jpg"
                alt="PetTrack App"
                className="relative w-64 sm:w-72 lg:w-80 rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-3 shadow-lg animate-pulse">
                <Bell className="w-5 h-5" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-gray-800 rounded-xl px-3 py-2 shadow-lg text-xs font-bold">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span>4.9 App Store</span>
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
              Funciones que te encantarán
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-gray-300 group"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500/30 transition-colors">
                    <Check className="w-3.5 h-3.5 text-teal-400" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4">
              <p className="text-sm text-gray-500 font-medium">
                Disponible para descargar:
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <Apple className="w-5 h-5 mr-2" />
                  App Store
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-20 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-xl font-bold text-white text-center mb-10">
            ¿Cómo funciona?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold text-white/10 group-hover:text-[#F97316]/30 transition-colors">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-[#F97316]" />
                  </div>
                </div>
                <h4 className="text-white font-semibold mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
