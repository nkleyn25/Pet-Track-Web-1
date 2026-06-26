import { useEffect, useRef, useState } from 'react';
import { Target, Eye, Heart, Users, TrendingUp, Award, GraduationCap, Linkedin } from 'lucide-react';

const APP_URL = 'https://github.com/nkleyn25/App-PetTrack/releases/tag/PetTrack';

const team = [
  { name: 'Nick Kleyn Escanta León', role: 'Co-Fundador & Desarrollo de App', icon: '👨‍💻' },
  { name: 'Sury Seyde Barre Barragán', role: 'Co-Fundadora & Marketing Digital', icon: '📣' },
  { name: 'Brithany Chasipanta Morales', role: 'Co-Fundadora & Operaciones', icon: '⚙️' },
  { name: 'Juan Carlos Burgos de la Cruz', role: 'Co-Fundador & Finanzas', icon: '💼' },
  { name: 'Efraín Geovanny Chusin Vega', role: 'Co-Fundador & Tecnología', icon: '🛠️' },
];

const values = [
  {
    icon: Heart,
    title: 'Pasión Animal',
    description: 'Amamos a las mascotas tanto como tú. Cada paseo es una oportunidad para brindarles felicidad y bienestar.',
  },
  {
    icon: Award,
    title: 'Profesionalismo',
    description: 'Cuidadores certificados en primeros auxilios, procesos verificados y estándares de calidad en cada servicio.',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Construimos una red de confianza entre dueños, cuidadores y mascotas en los mejores sectores de Quito.',
  },
  {
    icon: TrendingUp,
    title: 'Innovación',
    description: 'GPS en tiempo real, video en vivo y alertas inteligentes. Tecnología de punta para el mejor cuidado animal.',
  },
];

const keyFacts = [
  { value: '25–45', label: 'Edad del segmento objetivo', sublabel: 'años' },
  { value: '3', label: 'Sectores de Quito', sublabel: 'Carolina, Norte y Centro' },
  { value: '15–20%', label: 'Comisión por servicio', sublabel: 'sobre el precio total' },
  { value: '$5–$8', label: 'Precio base por paseo', sublabel: 'GPS incluido' },
];

export default function SobreNosotros() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre-nosotros"
      ref={sectionRef}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #fafafa 0%, #fff7f0 40%, #f0fdf9 80%, #f0f9ff 100%)',
      }}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-200/40 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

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
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nacimos en las aulas de la Universidad Central del Ecuador con una misión clara:
            transformar el cuidado de mascotas en Quito a través de tecnología, confianza y amor animal.
          </p>
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-10 items-center mb-20 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-card transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#F97316]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Nuestra Misión</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Proveer un servicio de paseo y cuidado de mascotas <strong>seguro, confiable y tecnológicamente avanzado</strong> que garantice la tranquilidad de los dueños y el bienestar de sus animales en Quito. Conectamos propietarios de mascotas con cuidadores profesionales certificados, ofreciendo monitoreo GPS, comunicación en tiempo real y procesos transparentes de pago y calificación.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-card transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Nuestra Visión</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Ser la <strong>plataforma líder de cuidado animal en Ecuador</strong> para 2028, reconocida por nuestra innovación tecnológica, calidad de servicio y compromiso con el bienestar animal. Expandirnos a nivel nacional cubriendo las principales ciudades del país con el mismo estándar de excelencia que ofrecemos en Quito.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-card transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Nuestro Origen</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                PetTrack nació como proyecto de la asignatura <strong>Creación de Empresas</strong> en la Facultad de Ciencias Administrativas de la <strong>Universidad Central del Ecuador</strong> (curso AE5-001), bajo la docencia de la Ing. María Fernanda Recalde. Cinco estudiantes apasionados por los animales y la tecnología se unieron para crear una solución real al problema de la falta de servicios de cuidado animal confiables en Quito.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-200/50 to-teal-200/50 rounded-3xl blur-2xl" />
            <img
              src="/images/cuidador-pro.jpg"
              alt="Cuidador profesional PetTrack"
              className="relative rounded-2xl shadow-xl w-full object-cover h-80 lg:h-[500px]"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <p className="text-sm font-semibold text-gray-900 mb-1">Cuidadores 100% Verificados</p>
              <p className="text-xs text-gray-600">Certificación en primeros auxilios caninos, verificación de identidad y antecedentes, más seguro de responsabilidad civil incluido.</p>
            </div>
          </div>
        </div>

        <div
          className={`mb-20 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">
            PetTrack en Números
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-3xl font-extrabold text-[#F97316] mb-1">{fact.value}</div>
                <div className="text-sm font-semibold text-gray-800 mb-0.5">{fact.label}</div>
                <div className="text-xs text-gray-500">{fact.sublabel}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mb-20 transition-all duration-700 delay-400 ${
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
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
            Nuestro Equipo Fundador
          </h3>
          <p className="text-gray-500 text-center text-sm mb-10 max-w-xl mx-auto">
            Cinco estudiantes de Administración de Empresas de la Universidad Central del Ecuador
            que decidieron convertir su idea en realidad.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl p-5 shadow-soft border border-gray-100 text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-teal-50 flex items-center justify-center mx-auto mb-3 text-3xl group-hover:scale-110 transition-transform duration-300">
                  {member.icon}
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-1 leading-snug">{member.name}</h4>
                <p className="text-gray-500 text-xs leading-snug">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-200/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
            >
              <Linkedin className="w-5 h-5" />
              Conoce nuestro proyecto completo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
