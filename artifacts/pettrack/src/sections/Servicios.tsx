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
  MessageCircle,
  CreditCard,
} from 'lucide-react';

const APP_URL = 'https://github.com/nkleyn25/App-PetTrack/releases/tag/PetTrack';

const services = [
  {
    icon: MapPin,
    title: 'GPS en Tiempo Real',
    description:
      'Sigue cada paso del paseo con geolocalización precisa. Ve la ruta exacta, velocidad y ubicación de tu mascota desde la app en cualquier momento.',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-500',
    borderColor: 'border-orange-100',
  },
  {
    icon: Shield,
    title: 'Cuidadores Certificados',
    description:
      'Todos verificados con revisión de identidad, antecedentes y certificación en primeros auxilios caninos. Tu mascota en manos 100% profesionales.',
    color: 'from-teal-500 to-emerald-500',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-500',
    borderColor: 'border-teal-100',
  },
  {
    icon: Calendar,
    title: 'Reservas Programadas',
    description:
      'Programa paseos con anticipación o solicita uno inmediato. Elige fecha, hora, duración y punto de encuentro desde la app en segundos.',
    color: 'from-sky-500 to-blue-500',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-500',
    borderColor: 'border-sky-100',
  },
  {
    icon: Video,
    title: 'Video en Vivo',
    description:
      'Observa a tu mascota durante el paseo con nuestra función de video streaming en tiempo real. Máxima tranquilidad garantizada.',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-500',
    borderColor: 'border-rose-100',
  },
  {
    icon: Bell,
    title: 'Botón de Emergencia',
    description:
      'Alertas push instantáneas y un botón de emergencia disponible 24/7 para situaciones que requieran atención o intervención inmediata.',
    color: 'from-red-500 to-orange-500',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-500',
    borderColor: 'border-red-100',
  },
  {
    icon: Star,
    title: 'Calificaciones y Reputación',
    description:
      'Sistema bidireccional de calificación y reseñas verificadas. Elige cuidadores según su historial real y puntaje en la comunidad.',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-500',
    borderColor: 'border-violet-100',
  },
  {
    icon: Clock,
    title: 'Historial de Paseos',
    description:
      'Accede al registro completo de todos los paseos: rutas guardadas, duración, fotos tomadas y observaciones de cada cuidador.',
    color: 'from-cyan-500 to-teal-500',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-500',
    borderColor: 'border-cyan-100',
  },
  {
    icon: MessageCircle,
    title: 'Chat en Tiempo Real',
    description:
      'Comunícate directamente con el cuidador durante el paseo. Recibe fotos, actualizaciones y mantente conectado en todo momento.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    iconColor: 'text-pink-500',
    borderColor: 'border-pink-100',
  },
  {
    icon: CreditCard,
    title: 'Pago Seguro Integrado',
    description:
      'Múltiples métodos de pago con pasarelas encriptadas. Gestión de comisiones automática y reembolsos procesados de forma transparente.',
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500',
    borderColor: 'border-amber-100',
  },
  {
    icon: Heart,
    title: 'Cuidado con Amor',
    description:
      'Nuestros cuidadores no solo pasean, crean un vínculo afectivo con tu mascota. Reportes de comportamiento y bienestar incluidos.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    borderColor: 'border-emerald-100',
  },
  {
    icon: Award,
    title: 'Seguro de Responsabilidad',
    description:
      'Póliza de responsabilidad civil activa durante cada servicio. Cobertura ante cualquier incidente durante el paseo o cuidado.',
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-500',
    borderColor: 'border-indigo-100',
  },
  {
    icon: Smartphone,
    title: 'Perfil de Mascota',
    description:
      'Crea el perfil completo de tu mascota: raza, edad, alergias, condiciones médicas, veterinario de contacto y necesidades especiales.',
    color: 'from-orange-400 to-rose-400',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-400',
    borderColor: 'border-orange-100',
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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="servicios"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #fff7f0 0%, #fffbf5 30%, #f0fdf9 70%, #f0f9ff 100%)',
      }}
    >
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-300/20 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-300/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-100/30 rounded-full blur-3xl" />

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
            Tecnología de punta combinada con el mejor cuidado profesional. Cada servicio está
            diseñado para garantizar la <strong>seguridad</strong> y <strong>felicidad</strong> de
            tu mascota en Quito.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              data-index={i}
              className={`group relative bg-white rounded-2xl p-5 shadow-soft border ${service.borderColor} hover:shadow-card transition-all duration-500 hover:-translate-y-1.5 cursor-default ${
                visibleCards.has(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div
                className={`w-12 h-12 rounded-xl ${service.bgColor} flex items-center justify-center mb-3.5 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className={`w-6 h-6 ${service.iconColor}`} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1.5 group-hover:text-[#F97316] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {service.description}
              </p>
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${service.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </div>
          ))}
        </div>

        <div className="mt-14 bg-white rounded-2xl shadow-card border border-orange-100 p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-extrabold text-gray-900 mb-1">
                Precios accesibles para todos
              </h3>
              <p className="text-gray-500 text-sm max-w-md">
                Servicio de paseo con GPS, monitoreo en vivo y cuidador certificado incluidos.
                Sin costos ocultos, sin sorpresas.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-5 shrink-0">
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-0.5">Paseo básico (30 min)</p>
                <p className="text-4xl font-extrabold text-[#F97316]">$5 <span className="text-xl text-gray-500 font-semibold">USD</span></p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-200" />
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-0.5">Paseo completo (60 min)</p>
                <p className="text-4xl font-extrabold text-[#14B8A6]">$8 <span className="text-xl text-gray-500 font-semibold">USD</span></p>
              </div>
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-gradient-primary hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-orange-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl whitespace-nowrap"
              >
                Reservar ahora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
