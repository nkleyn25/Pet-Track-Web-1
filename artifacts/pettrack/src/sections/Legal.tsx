import { X, FileText, Shield, Cookie, Lock } from 'lucide-react';

type LegalSection = 'terminos' | 'privacidad' | 'cookies' | 'datos' | null;

interface LegalProps {
  section: LegalSection;
  onClose: () => void;
}

const legalContent: Record<NonNullable<LegalSection>, {
  title: string;
  icon: typeof FileText;
  lastUpdated: string;
  content: { subtitle: string; text: string }[];
}> = {
  terminos: {
    title: 'Términos de Servicio',
    icon: FileText,
    lastUpdated: '12 de junio de 2026',
    content: [
      {
        subtitle: '1. Aceptación de los Términos',
        text: 'Al acceder y utilizar la plataforma PetTrack, usted acepta cumplir con estos Términos de Servicio. Si no está de acuerdo con alguna parte de estos términos, no podrá utilizar nuestros servicios. PetTrack se reserva el derecho de modificar estos términos en cualquier momento.',
      },
      {
        subtitle: '2. Descripción del Servicio',
        text: 'PetTrack es una plataforma digital que conecta a dueños de mascotas con paseadores y cuidadores certificados en la ciudad de Quito. Ofrecemos servicios de paseo, cuidado temporal, monitoreo GPS en tiempo real y herramientas de seguridad para el bienestar de las mascotas.',
      },
      {
        subtitle: '3. Registro y Cuentas',
        text: 'Para utilizar PetTrack, los usuarios deben registrarse proporcionando información veraz y completa. Los usuarios son responsables de mantener la confidencialidad de sus credenciales y de todas las actividades que ocurran bajo su cuenta. Deben ser mayores de 18 años para crear una cuenta.',
      },
      {
        subtitle: '4. Servicios de Paseo y Cuidado',
        text: 'Los servicios son prestados por cuidadores independientes verificados por PetTrack. La plataforma actúa como intermediaria y no es empleadora directa de los cuidadores. PetTrack cobra una comisión del 15% al 20% por cada servicio intermediado.',
      },
      {
        subtitle: '5. Pagos y Reembolsos',
        text: 'Los pagos se procesan a través de pasarelas de pago seguras. Los precios de los servicios oscilan entre $5 y $8 USD por paseo con monitoreo GPS incluido. Las políticas de cancelación y reembolso se aplican según el momento de la cancelación: cancelaciones con más de 24 horas de anticipación reciben reembolso completo.',
      },
      {
        subtitle: '6. Responsabilidad',
        text: 'PetTrack implementa medidas de seguridad rigurosas incluyendo verificación de cuidadores, seguro de responsabilidad civil y monitoreo en tiempo real. Sin embargo, los usuarios aceptan que existen riesgos inherentes al cuidado de mascotas y liberan a PetTrack de responsabilidades derivadas de negligencia grave de los cuidadores.',
      },
      {
        subtitle: '7. Conducta del Usuario',
        text: 'Los usuarios se comprometen a utilizar la plataforma de manera lawful, no realizar actividades fraudulentas, proporcionar información veraz sobre sus mascotas, tratar a los cuidadores con respeto y cumplir con las políticas de cancelación establecidas.',
      },
      {
        subtitle: '8. Terminación',
        text: 'PetTrack se reserva el derecho de suspender o terminar cuentas que violen estos términos. Los usuarios pueden cerrar su cuenta en cualquier momento contactando a soporte.',
      },
    ],
  },
  privacidad: {
    title: 'Política de Privacidad',
    icon: Shield,
    lastUpdated: '12 de junio de 2026',
    content: [
      {
        subtitle: '1. Información que Recopilamos',
        text: 'Recopilamos información personal como nombre, correo electrónico, teléfono, dirección, datos de mascotas (nombre, raza, edad, condiciones médicas), ubicación GPS durante los paseos, historial de servicios y calificaciones. También recopilamos datos de uso de la plataforma.',
      },
      {
        subtitle: '2. Uso de la Información',
        text: 'Utilizamos la información para: proporcionar y mejorar nuestros servicios, conectar dueños con cuidadores, procesar pagos, enviar notificaciones sobre servicios, garantizar la seguridad durante los paseos, cumplir con obligaciones legales y realizar análisis para mejorar la experiencia del usuario.',
      },
      {
        subtitle: '3. Compartir Información',
        text: 'Compartimos información limitada con cuidadores asignados (nombre del dueño, datos de la mascota, dirección de encuentro). No vendemos información personal a terceros. Podemos compartir datos con proveedores de servicios que nos ayudan a operar la plataforma, siempre bajo acuerdos de confidencialidad.',
      },
      {
        subtitle: '4. Seguridad de Datos',
        text: 'Implementamos medidas técnicas y organizativas para proteger la información personal, incluyendo encriptación SSL, autenticación de dos factores, almacenamiento seguro en servidores cloud y auditorías periódicas de seguridad.',
      },
      {
        subtitle: '5. Retención de Datos',
        text: 'Conservamos la información personal mientras la cuenta esté activa o según sea necesario para cumplir con obligaciones legales. Los usuarios pueden solicitar la eliminación de sus datos contactando a pettrack.mascotas@gmail.com.',
      },
      {
        subtitle: '6. Derechos del Usuario',
        text: 'Los usuarios tienen derecho a acceder, rectificar, eliminar y portar sus datos personales. También pueden oponerse al tratamiento de sus datos y retirar su consentimiento en cualquier momento.',
      },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    icon: Cookie,
    lastUpdated: '12 de junio de 2026',
    content: [
      {
        subtitle: '1. ¿Qué son las Cookies?',
        text: 'Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita nuestra plataforma. Nos ayudan a proporcionar una mejor experiencia de usuario y a entender cómo se utiliza PetTrack.',
      },
      {
        subtitle: '2. Tipos de Cookies que Utilizamos',
        text: 'Cookies esenciales: Necesarias para el funcionamiento de la plataforma (autenticación, seguridad). Cookies de rendimiento: Nos ayudan a entender cómo interactúan los usuarios con la plataforma (Google Analytics). Cookies de funcionalidad: Recordar preferencias del usuario (idioma, ubicación). Cookies de marketing: Para mostrar anuncios relevantes (solo con consentimiento).',
      },
      {
        subtitle: '3. Control de Cookies',
        text: 'Los usuarios pueden gestionar sus preferencias de cookies a través de la configuración de su navegador. Pueden aceptar, rechazar o eliminar cookies. Sin embargo, deshabilitar cookies esenciales puede afectar el funcionamiento de la plataforma.',
      },
      {
        subtitle: '4. Cookies de Terceros',
        text: 'Utilizamos servicios de terceros como Google Analytics y proveedores de pago que pueden establecer sus propias cookies. Estos terceros tienen sus propias políticas de privacidad y cookies.',
      },
      {
        subtitle: '5. Consentimiento',
        text: 'Al utilizar PetTrack, usted consiente el uso de cookies según lo descrito en esta política. Puede cambiar sus preferencias en cualquier momento a través del banner de cookies o la configuración de su cuenta.',
      },
    ],
  },
  datos: {
    title: 'Protección de Datos Personales',
    icon: Lock,
    lastUpdated: '12 de junio de 2026',
    content: [
      {
        subtitle: '1. Marco Legal',
        text: 'PetTrack cumple con la Ley Orgánica de Protección de Datos Personales del Ecuador y el Reglamento General de Protección de Datos (GDPR) para usuarios de la Unión Europea. Estamos registrados ante la Autoridad de Protección de Datos correspondiente.',
      },
      {
        subtitle: '2. Principios de Protección',
        text: 'Principio de licitud, lealtad y transparencia: Informamos claramente sobre el uso de los datos. Principio de minimización: Solo recopilamos datos necesarios. Principio de exactitud: Mantenemos los datos actualizados. Principio de limitación de plazo: Conservamos datos solo el tiempo necesario.',
      },
      {
        subtitle: '3. Responsable del Tratamiento',
        text: 'PetTrack S.A.S., con domicilio en Quito, Ecuador, es responsable del tratamiento de los datos personales. Puede contactar a nuestro Oficial de Protección de Datos en pettrack.mascotas@gmail.com.',
      },
      {
        subtitle: '4. Medidas de Seguridad',
        text: 'Implementamos encriptación de datos en tránsito y en reposo, control de acceso basado en roles, auditorías de seguridad periódicas, planes de respuesta a incidentes, y capacitación del personal en protección de datos.',
      },
      {
        subtitle: '5. Transferencias Internacionales',
        text: 'Algunos servicios cloud utilizados pueden implicar transferencias de datos fuera de Ecuador. Garantizamos que estas transferencias se realizan con salvaguardias adecuadas (cláusulas contractuales tipo).',
      },
      {
        subtitle: '6. Ejercicio de Derechos',
        text: 'Para ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación y Oposición), envíe una solicitud a pettrack.mascotas@gmail.com con copia de su documento de identidad. Responderemos dentro de los 20 días hábiles siguientes.',
      },
      {
        subtitle: '7. Violaciones de Datos',
        text: 'En caso de una violación de seguridad que afecte datos personales, notificaremos a la autoridad competente dentro de las 72 horas y a los usuarios afectados cuando exista un riesgo alto para sus derechos.',
      },
    ],
  },
};

export default function Legal({ section, onClose }: LegalProps) {
  if (!section) return null;

  const data = legalContent[section];
  const Icon = data.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#F97316]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{data.title}</h2>
              <p className="text-xs text-gray-500">Última actualización: {data.lastUpdated}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[60vh] p-6 space-y-6">
          {data.content.map((item, i) => (
            <div key={i} className="space-y-2">
              <h3 className="font-bold text-gray-900">{item.subtitle}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gradient-primary text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}

export type { LegalSection };
