export interface ServiceOption {
  v: string;
  l: string;
  icon: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export const CALENDLY_URL = 'https://calendly.com/rodrigo-contreras-futura/30min';

export const SERVICE_OPTIONS: ServiceOption[] = [
  { v: 'desarrollo-web',  l: 'Desarrollo Web',          icon: '◐' },
  { v: 'ti-soporte',      l: 'Soluciones TI',           icon: '◈' },
  { v: 'ciberseguridad',  l: 'Ciberseguridad',          icon: '⛨' },
  { v: 'ia',              l: 'Inteligencia Artificial',  icon: '✦' },
  { v: 'seo',             l: 'SEO y Marketing',          icon: '↗' },
  { v: 'sap',             l: 'SAP Business One',         icon: '◆' },
  { v: 'otro',            l: 'Otro / Consulta general',  icon: '◇' },
];

export const CONTACT_FAQS: FAQItem[] = [
  {
    q: '¿Cuánto demoran en responder?',
    a: 'Menos de 24 horas hábiles. La mayoría de los mensajes recibe primera respuesta el mismo día, dentro del horario de oficina (lun-vie, 09:00 a 17:45). Para urgencias, recomendamos WhatsApp directo al +56 9 6418 9977.',
  },
  {
    q: '¿La reunión inicial tiene costo?',
    a: 'No. La primera reunión de diagnóstico (30 minutos por Google Meet) es sin costo y sin compromiso. La idea es entender su contexto y ver si encajamos antes de avanzar a una propuesta formal.',
  },
  {
    q: '¿Atienden a clientes fuera de Santiago?',
    a: 'Sí. Trabajamos con empresas de todo Chile de forma remota, manteniendo reuniones periódicas por videollamada. También atendemos clientes en otros países de Latinoamérica con la misma metodología.',
  },
  {
    q: '¿Manejan información confidencial bajo NDA?',
    a: 'Por supuesto. Si su proyecto requiere acuerdo de confidencialidad, lo firmamos antes de la primera reunión técnica. Compártanoslo desde el formulario o coordine por WhatsApp y lo gestionamos.',
  },
  {
    q: '¿En qué idiomas atienden?',
    a: 'Español e inglés. Todo nuestro equipo se maneja en ambos idiomas, tanto para reuniones como para documentación técnica y entregables.',
  },
];
