import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, TrendingUp, Users, CheckCircle } from 'lucide-react';

const zones = [
  {
    name: 'La Carolina',
    description:
      'El corazón del norte de Quito. Con el emblemático Parque La Carolina, amplias avenidas residenciales y la mayor concentración de dueños de mascotas de la ciudad. Ideal para paseos largos, seguros y con mucho verde. Es nuestra zona con mayor demanda y cuidadores disponibles.',
    image: '/images/zona-carolina.jpg',
    stats: { users: '800+', routes: '15 rutas', rating: '4.9' },
    features: ['Parque La Carolina', 'Av. Amazonas', 'Av. 6 de Diciembre', 'Zona residencial norte'],
    color: 'from-emerald-500 to-teal-600',
    accentColor: '#10B981',
    badge: 'Zona más popular',
  },
  {
    name: 'Norte de Quito',
    description:
      'Sector moderno con amplias avenidas, conjuntos residenciales y zonas verdes urbanas. Incluye áreas como Iñaquito, Quito Norte y Carcelén. Perfecta para paseos matutinos en un entorno seguro, bien iluminado y con excelente infraestructura vial.',
    image: '/images/zona-norte.jpg',
    stats: { users: '650+', routes: '12 rutas', rating: '4.8' },
    features: ['Av. de los Shyris', 'Parque Bicentenario', 'Sector Iñaquito', 'Carcelén residencial'],
    color: 'from-sky-500 to-blue-600',
    accentColor: '#0EA5E9',
    badge: 'En expansión',
  },
  {
    name: 'Centro Histórico',
    description:
      'El Quito colonial con sus plazas emblemáticas, calles empedradas y jardines históricos. Un paseo cultural para tu mascota rodeado de patrimonio de la humanidad. Zonas verdes como La Alameda y El Ejido, perfectas para paseos tranquilos.',
    image: '/images/zona-centro.jpg',
    stats: { users: '500+', routes: '10 rutas', rating: '4.7' },
    features: ['Plaza Grande', 'Parque La Alameda', 'El Ejido', 'La Ronda'],
    color: 'from-orange-500 to-amber-600',
    accentColor: '#F59E0B',
    badge: 'Patrimonio UNESCO',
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="zonas"
      ref={sectionRef}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1e293b 0%, #0f172a 50%, #1e293b 100%)',
      }}
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-teal-500/20 text-teal-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border border-teal-500/20">
            <Navigation className="w-4 h-4" />
            Zonas de Cobertura
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Operamos en los mejores{' '}
            <span className="text-[#F97316]">sectores de Quito</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Hemos seleccionado estratégicamente las zonas con mayor demanda y las mejores
            condiciones para el paseo y cuidado de mascotas en la ciudad.
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {zones.map((zone, i) => (
            <button
              key={zone.name}
              onClick={() => setActiveZone(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeZone === i
                  ? 'bg-gradient-primary text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/15 border border-white/10'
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
                <div className="relative group order-2 lg:order-1">
                  <div className="absolute -inset-2 rounded-3xl blur-xl opacity-30 transition-opacity group-hover:opacity-50" style={{ background: `linear-gradient(135deg, ${zone.accentColor}, ${zone.accentColor}80)` }} />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img
                      src={zone.image}
                      alt={zone.name}
                      className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <MapPin className="w-5 h-5" style={{ color: zone.accentColor }} />
                        <span className="font-bold text-xl">{zone.name}</span>
                      </div>
                      <span
                        className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                        style={{ backgroundColor: zone.accentColor }}
                      >
                        {zone.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 order-1 lg:order-2">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {zone.name}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-base">
                    {zone.description}
                  </p>

                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Puntos de servicio:</p>
                    <div className="flex flex-wrap gap-2">
                      {zone.features.map((feature) => (
                        <span
                          key={feature}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-white"
                          style={{ backgroundColor: `${zone.accentColor}25`, borderColor: `${zone.accentColor}40`, border: '1px solid' }}
                        >
                          <CheckCircle className="w-3.5 h-3.5" style={{ color: zone.accentColor }} />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                      <Users className="w-5 h-5 mx-auto mb-1.5" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-white text-lg">{zone.stats.users}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Usuarios activos</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                      <Navigation className="w-5 h-5 mx-auto mb-1.5" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-white text-lg">{zone.stats.routes}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Disponibles</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                      <TrendingUp className="w-5 h-5 mx-auto mb-1.5" style={{ color: zone.accentColor }} />
                      <div className="font-bold text-white text-lg">{zone.stats.rating}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Calificación</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-white/5 border border-white/10 rounded-2xl px-8 py-5 inline-block">
            <p className="text-gray-400 text-sm">
              🚀 <strong className="text-white">Próximamente</strong> expandiremos a Valle de los Chillos, Cumbayá y Sangolquí.
              ¿Quieres que lleguemos a tu zona?{' '}
              <a href="mailto:pettrack.mascotas@gmail.com" className="text-[#F97316] hover:underline font-semibold">
                Escríbenos
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
