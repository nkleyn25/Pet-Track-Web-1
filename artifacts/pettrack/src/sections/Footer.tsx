import { Mail, Phone, MapPin, ExternalLink, Heart } from 'lucide-react';

const empresaLinks = [
  { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
  { label: 'Nuestro Equipo', href: '#sobre-nosotros' },
  { label: 'Carreras', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Prensa', href: '#' },
];

const legalLinks = [
  { label: 'Términos de Servicio', href: '#terminos' },
  { label: 'Política de Privacidad', href: '#privacidad' },
  { label: 'Política de Cookies', href: '#cookies' },
  { label: 'Protección de Datos', href: '#datos' },
  { label: 'Licencias', href: '#' },
];

const serviciosLinks = [
  { label: 'Paseo de Mascotas', href: '#servicios' },
  { label: 'Cuidado Temporal', href: '#servicios' },
  { label: 'Monitoreo GPS', href: '#servicios' },
  { label: 'Cuidadores Certificados', href: '#servicios' },
  { label: 'Reservas Digitales', href: '#servicios' },
];

const zonasLinks = [
  { label: 'La Carolina', href: '#zonas' },
  { label: 'Norte de Quito', href: '#zonas' },
  { label: 'Centro Histórico', href: '#zonas' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#') && href.length > 1) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-[#F97316] via-[#2DD4BF] to-[#F97316]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 mb-4">
              <img
                src="/images/pettrack-logo.jpg"
                alt="PetTrack"
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-bold">
                Pet<span className="text-[#F97316]">Track</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Plataforma digital de cuidado y paseo de mascotas en Quito. Tecnología,
              seguridad y amor animal en un solo lugar.
            </p>
            <div className="space-y-2">
              <a
                href="mailto:hola@pettrack.ec"
                className="flex items-center gap-2 text-gray-400 hover:text-[#F97316] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                hola@pettrack.ec
              </a>
              <a
                href="tel:+593987654321"
                className="flex items-center gap-2 text-gray-400 hover:text-[#F97316] transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +593 98 765 4321
              </a>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Quito, Ecuador</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#F97316] rounded-full" />
              Empresa
            </h4>
            <ul className="space-y-2.5">
              {empresaLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#') && link.href.length > 1) {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }
                    }}
                    className="text-gray-400 hover:text-[#F97316] transition-colors text-sm flex items-center gap-1 group"
                  >
                    {link.label}
                    {link.href === '#' && (
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#2DD4BF] rounded-full" />
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {serviciosLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-400 hover:text-[#F97316] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#F97316] rounded-full" />
              Zonas
            </h4>
            <ul className="space-y-2.5">
              {zonasLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-400 hover:text-[#F97316] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#2DD4BF] rounded-full" />
              Legal
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#') && link.href.length > 1) {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }
                    }}
                    className="text-gray-400 hover:text-[#F97316] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white mb-1">¿Quieres recibir nuestras novedades?</h4>
              <p className="text-gray-400 text-sm">Suscríbete para recibir ofertas y noticias sobre PetTrack.</p>
            </div>
            <div className="flex w-full sm:w-auto gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 sm:w-64 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent text-sm"
              />
              <button className="px-5 py-2.5 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-xl transition-all duration-200 text-sm whitespace-nowrap">
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} PetTrack. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Hecho con <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> en Quito, Ecuador
          </p>
        </div>
      </div>
    </footer>
  );
}
