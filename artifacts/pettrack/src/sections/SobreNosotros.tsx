import { useEffect, useRef, useState } from 'react';
import { Target, Eye, Heart, Users, TrendingUp, Award } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Pasión Animal',
    description: 'Amamos a las mascotas tanto como tú. Cada paseo es una oportunidad para brindarles felicidad.',
  },
  {
    icon: Award,
    title: 'Profesionalismo',
    description: 'Cuidadores certificados, procesos verificados y estándares de calidad en cada servicio.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Construimos una red de confianza entre dueños, cuidadores y mascotas en Quito.',
  },
  {
    icon: TrendingUp,
    title: 'Innovación',
    description: 'Tecnología de punta para ofrecerte el mejor servicio de cuidado animal de la ciudad.',
  },
];

export default function SobreNosotros() {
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
      id="sobre-nosotros"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-gradient-warm relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Users className="w-4 h-4" />
            Sobre Nosotros
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            La historia de{' '}
            <span className="text-gradient">PetTrack</span>
          </h2>
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-12 items-center mb-20 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#F97316]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Nuestra Misión</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Proveer un servicio de paseo y cuidado de mascotas seguro, confiable y tecnológicamente
                avanzado que garantice la tranquilidad de los dueños y el bienestar de sus animales
                de compañía en la ciudad de Quito.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Nuestra Visión</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Ser la plataforma líder de cuidado animal en Ecuador, reconocida por nuestra
                innovación tecnológica, calidad de servicio y compromiso con el bienestar animal,
                expandiéndonos a nivel nacional para 2028.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-200/50 to-teal-200/50 rounded-3xl blur-2xl" />
            <img
              src="/images/perro-parque.jpg"
              alt="Perro feliz en el parque"
              className="relative rounded-2xl shadow-xl w-full object-cover h-80 lg:h-96"
            />
          </div>
        </div>

        <div
          className={`transition-all duration-700 delay-400 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">
            Nuestros Valores
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-block bg-white rounded-2xl shadow-soft border border-gray-100 px-8 py-6 max-w-2xl">
            <p className="text-gray-600 text-sm leading-relaxed">
              PetTrack nació como un proyecto universitario en la{' '}
              <span className="font-semibold text-gray-800">Universidad Central del Ecuador</span>,
              creado por un equipo de estudiantes apasionados por los animales y la tecnología.
              Hoy, seguimos creciendo con el mismo espíritu innovador y amor por las mascotas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
