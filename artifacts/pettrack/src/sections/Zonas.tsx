import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, TrendingUp, Users } from 'lucide-react';

const zones = [
  {
    name: 'La Carolina',
    description:
      'El corazón del norte de Quito. Parques amplios, zonas residenciales y la mayor concentración de dueños de mascotas de la ciudad. Ideal para paseos largos y seguros.',
    image: '/images/zona-carolina.jpg',
    stats: { users: '800+', routes: '15 rutas', rating: '4.9' },
    features: ['Parque La Carolina', 'Av. Amazonas', 'Zona residencial'],
    color: 'from-emerald-500 to-teal-600',
    accentColor: '#10B981',
  },
  {
    name: 'Norte de Quito',
    description:
      'Zona moderna y exclusiva con amplias avenidas, parques urbanos y edificios residenciales. Perfecta para paseos en un entorno seguro y bien iluminado.',
    image: '/images/zona-norte.jpg',
    stats: { users: '650+', routes: '12 rutas', rating: '4.8' },
    features: ['Av. de los Shyris', 'Parque Bicentenario', 'Cumbayá cercano'],
    color: 'from-sky-500 to-blue-600',
    accentColor: '#0EA5E9',
  },
  {
    name: 'Centro Histórico',
    description:
      'El Quito colonial con sus plazas, calles empedradas y jardines históricos. Un paseo cultural para tu mascota rodeado de patrimonio y áreas verdes.',
    image: '/images/zona-centro.jpg',
    stats: { users: '500+', routes: '10 rutas', rating: '4.7' },
    features: ['Plaza Grande', 'Plaza de San Francisco', 'La Ronda'],
    color: 'from-orange-500 to-amber-600',
    accentColor: '#F59E0B',
  },
];

export default function Zonas() {
  const [activeZone, setActiveZone] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="zonas"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-orange-100/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Navigation className="w-4 h-4" />
            Zonas de Cobertura
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Operamos en los mejores{' '}
            <span className="text-gradient">sectores de Quito</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hemos seleccionado estratégicamente las zonas con mayor demanda y
            las condiciones ideales para el paseo y cuidado de tu mascota.
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-3 mb-10 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {zones.map((zone, i) => (
            <button
              key={zone.name}
              onClick={() => setActiveZone(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeZone === i
                  ? 'bg-gradient-primary text-white shadow-lg shadow-orange-200/50'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MapPin className="w-4 h-4" />
              {zone.name}
            </button>
          ))}
        </div>

        <div
          className={`transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {zones.map((zone, i) => (
            <div
              key={zone.name}
              className={`${activeZone === i ? 'block' : 'hidden'} animate-in fade-in duration-500`}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r rounded-3xl blur-xl opacity-40 transition-opacity group-hover:opacity-60" style={{ background: `linear-gradient(135deg, ${zone.accentColor}40, ${zone.accentColor}20)` }} />
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={zone.image}
                      alt={zone.name}
                      className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white">
                        <MapPin className="w-5 h-5" />
                        <span className="font-bold text-lg">{zone.name}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {zone.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {zone.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {zone.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium"
                        style={{
                          backgroundColor: `${zone.accentColor}15`,
                          color: zone.accentColor,
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                      <Users className="w-5 h-5 mx-auto mb-1" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-gray-900">{zone.stats.users}</div>
                      <div className="text-xs text-gray-500">Usuarios</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                      <Navigation className="w-5 h-5 mx-auto mb-1" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-gray-900">{zone.stats.routes}</div>
                      <div className="text-xs text-gray-500">Disponibles</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                      <TrendingUp className="w-5 h-5 mx-auto mb-1" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-gray-900">{zone.stats.rating}</div>
                      <div className="text-xs text-gray-500">Calificación</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400">
            * Próximamente expandiremos a más sectores de Quito.
            ¿Te gustaría que lleguemos a tu zona?{' '}
            <a href="#" className="text-[#F97316] hover:underline font-medium">
              Cuéntanos
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
