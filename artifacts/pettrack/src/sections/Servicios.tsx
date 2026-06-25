import { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Shield,
  Calendar,
  Video,
  Star,
  Bell,
  Clock,
  Heart,
  Award,
  Smartphone,
} from 'lucide-react';

const services = [
  {
    icon: MapPin,
    title: 'GPS en Tiempo Real',
    description:
      'Sigue cada paso del paseo de tu mascota con geolocalización precisa. Sabrás exactamente dónde está en todo momento.',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-500',
  },
  {
    icon: Shield,
    title: 'Cuidadores Certificados',
    description:
      'Todos nuestros paseadores son verificados y certificados en primeros auxilios caninos. Tu mascota está en manos profesionales.',
    color: 'from-teal-500 to-emerald-500',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-500',
  },
  {
    icon: Calendar,
    title: 'Reservas Digitales',
    description:
      'Programa paseos con anticipación o solicita uno inmediato. Elige fecha, hora y punto de encuentro desde la app.',
    color: 'from-sky-500 to-blue-500',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-500',
  },
  {
    icon: Video,
    title: 'Video en Vivo',
    description:
      'Observa a tu mascota durante el paseo con nuestra función de streaming en vivo. Tranquilidad garantizada.',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-500',
  },
  {
    icon: Bell,
    title: 'Alertas y Botón de Emergencia',
    description:
      'Recibe notificaciones instantáneas y cuenta con un botón de emergencia para situaciones que requieran atención inmediata.',
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-500',
  },
  {
    icon: Star,
    title: 'Calificaciones y Reputación',
    description:
      'Sistema de calificación bidireccional. Elige cuidadores según su reputación y deja tu opinión sobre el servicio.',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-500',
  },
  {
    icon: Clock,
    title: 'Historial de Paseos',
    description:
      'Accede al registro completo de todos los paseos: rutas, duración, fotos y observaciones de cada cuidador.',
    color: 'from-cyan-500 to-teal-500',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-500',
  },
  {
    icon: Heart,
    title: 'Cuidado con Amor',
    description:
      'Nuestros cuidadores no solo pasean, se conectan emocionalmente con tu mascota brindándole atención y cariño.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    iconColor: 'text-pink-500',
  },
  {
    icon: Award,
    title: 'Seguro de Responsabilidad',
    description:
      'Contamos con póliza de responsabilidad civil que cubre incidentes durante los paseos y cuidado de tu mascota.',
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
];

export default function Servicios() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            setVisibleCards((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicios" className="py-20 lg:py-28 bg-gradient-warm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Smartphone className="w-4 h-4" />
            Nuestros Servicios
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Todo lo que tu mascota{' '}
            <span className="text-gradient">necesita</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tecnología de punta combinada con el mejor cuidado profesional para garantizar
            la seguridad y felicidad de tu mascota en cada paseo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              data-index={i}
              className={`group relative bg-white rounded-2xl p-6 shadow-soft border border-gray-100/80 hover:shadow-card transition-all duration-500 hover:-translate-y-1 ${
                visibleCards.has(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#F97316] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-soft border border-gray-100 px-8 py-5">
            <div className="text-left">
              <p className="text-sm text-gray-500 font-medium">Precios desde</p>
              <p className="text-3xl font-extrabold text-[#F97316]">
                $5 <span className="text-lg text-gray-600 font-semibold">- $8 USD</span>
              </p>
              <p className="text-xs text-gray-400">por paseo con monitoreo GPS incluido</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
