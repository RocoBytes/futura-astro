// Data for /servicios/desarrollo-web

export interface WhyItem {
  n: string;
  t: string;
  d: string;
}

export interface ProjectType {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  iconPath: string;
}

export interface ProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface TechGroup {
  g: string;
  items: string[];
  badge?: string;
}

export interface CaseMetric {
  v: string;
  l: string;
}

export interface Case {
  client: string;
  industry: string;
  type: string;
  summary: string;
  metrics: CaseMetric[];
  tags: string[];
  color: 'blue' | 'purple' | 'green' | 'amber';
  visual: 'corp' | 'shop' | 'app' | 'legal';
}

export interface ColorEntry {
  a: string;
  b: string;
  border: string;
  accent: string;
}

export interface OtherService {
  t: string;
  d: string;
  icon: string;
  href: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

// ── Data ────────────────────────────────────────────────────────────────────

export const WHY_MATTERS: WhyItem[] = [
  {
    n: '/01',
    t: 'Tu canal comercial 24/7',
    d: 'Tu sitio trabaja mientras duermes. Si carga lento o no aparece en Google, pierdes oportunidades todos los días — literalmente.',
  },
  {
    n: '/02',
    t: 'Confianza desde el primer click',
    d: 'Un sitio profesional comunica seriedad. Reduce fricción en la cotización y convierte visitas escépticas en clientes que llaman.',
  },
  {
    n: '/03',
    t: 'Datos para decidir',
    d: 'Integramos Analytics, Search Console y eventos personalizados. Sabes qué funciona, qué no, y dónde invertir tu próximo peso.',
  },
  {
    n: '/04',
    t: 'Inversión, no gasto',
    d: 'Diseñado para performance, SEO y conversiones. El sitio se paga a sí mismo cuando empieza a generar leads y ventas medibles.',
  },
];

export const PROJECT_TYPES: ProjectType[] = [
  {
    tag: 'Conversión',
    t: 'Landing Page',
    d: 'Una página de alto impacto pensada para campañas, lanzamientos o productos puntuales. Carga rápida y un único objetivo: convertir.',
    feats: ['Formulario + WhatsApp', 'Integración con Ads/Meta', 'A/B testing opcional'],
    time: '2 a 3 días',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
  },
  {
    tag: 'Presencia',
    t: 'Sitio Corporativo',
    d: 'Sitio multi-página autoadministrable, optimizado para SEO y diseñado para comunicar profesionalismo. Tu carta de presentación digital.',
    feats: ['Páginas ilimitadas', 'Blog + CMS', 'SEO técnico incluido'],
    time: '3 a 7 días',
    featured: true,
    iconPath: 'M3 4h18v14H3zM3 8h18M7 12h4M7 15h6',
  },
  {
    tag: 'Ventas',
    t: 'Ecommerce',
    d: 'Tienda online completa con catálogo, carrito, pagos y despacho. Integrada al SII, Transbank, MercadoPago y los servicios logísticos chilenos.',
    feats: ['Webpay + MercadoPago', 'SII + boleta electrónica', 'Chilexpress · Starken'],
    time: '3 a 10 días',
    iconPath: 'M9 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM3 3h2l2.5 12h12l2-8H6',
  },
  {
    tag: 'A medida',
    t: 'Web App',
    d: 'Aplicación web compleja con lógica de negocio, autenticación, dashboards y APIs. Cuando el sitio necesita comportarse como un producto.',
    feats: ['Login + roles', 'APIs + integraciones', 'Panel de administración'],
    time: '4 a 21 días',
    iconPath: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico y objetivos',
    d: 'Entendemos el negocio, público, oferta y competencia. Salimos con métricas que vamos a mover.',
    out: 'Brief técnico',
  },
  {
    n: '02',
    t: 'Estructura y contenido',
    d: 'Propuesta de secciones, jerarquía de información, mensajes clave y CTAs. El plano antes de construir.',
    out: 'Wireframes + copy',
  },
  {
    n: '03',
    t: 'Diseño y desarrollo',
    d: 'UI moderna y responsiva enfocada en conversión. Demos quincenales con el equipo del cliente.',
    out: 'Sitio funcional',
  },
  {
    n: '04',
    t: 'SEO técnico y performance',
    d: 'Velocidad, indexación, metadatos, Schema.org y buenas prácticas Core Web Vitals desde el día uno.',
    out: 'PageSpeed 90+',
  },
  {
    n: '05',
    t: 'Integraciones y medición',
    d: 'Formularios, WhatsApp, CRM, Google Analytics, Search Console, Pixel y eventos personalizados.',
    out: 'Datos en vivo',
  },
  {
    n: '06',
    t: 'Lanzamiento y mejora continua',
    d: 'Monitoreo activo, ajustes según data real y un plan mensual opcional de manutención y mejoras.',
    out: 'Soporte continuo',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    g: 'Frontend',
    items: ['Astro', 'React', 'Next.js', 'Nuxt', 'Angular', 'Vue', 'TypeScript', 'Tailwind'],
  },
  {
    g: 'CMS y Ecommerce',
    items: ['WordPress', 'WooCommerce', 'Shopify', 'Strapi', 'Sanity'],
  },
  {
    g: 'Backend y Datos',
    items: ['Node.js', 'Python', 'FastAPI', 'Django', 'PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'Supabase', 'Neon.tech', 'SAP HANA S/4'],
  },
  {
    g: 'Infra y Hosting',
    items: ['AWS', 'Google Cloud', 'Vercel', 'Cloudflare', 'Render', 'DigitalOcean', 'Hostinger'],
  },
  {
    g: 'Pagos e integraciones',
    items: ['Webpay', 'MercadoPago', 'Stripe', 'Flow', 'SII', 'SAP', 'Ariba', 'WhatsApp Business', 'HubSpot'],
    badge: '+50 integraciones',
  },
  {
    g: 'Analítica y SEO',
    items: ['Google Analytics', 'GA4', 'Search Console', 'Semrush', 'MonsterInsights', 'Sentry', 'Meta Pixel', 'Schema.org', 'Hotjar'],
  },
];

export const COLOR_MAP: Record<string, ColorEntry> = {
  blue:   { a: 'rgba(122,161,255,.18)', b: 'rgba(74,108,247,.06)',  border: 'rgba(122,161,255,.3)',  accent: '#7aa1ff' },
  purple: { a: 'rgba(198,154,255,.18)', b: 'rgba(122,73,247,.06)', border: 'rgba(198,154,255,.3)', accent: '#c69aff' },
  green:  { a: 'rgba(122,255,155,.16)', b: 'rgba(64,200,120,.05)', border: 'rgba(122,255,155,.28)', accent: '#7aff9b' },
  amber:  { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)', border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
};

export const CASES: Case[] = [
  {
    client: 'Distribuidora Cordillera',
    industry: 'Distribución B2B',
    type: 'Sitio Corporativo',
    summary: 'Rediseño completo + portal de clientes con catálogo y cotización online.',
    metrics: [
      { v: '+47%', l: 'leads/mes' },
      { v: '1.2s', l: 'LCP' },
      { v: '96', l: 'PageSpeed' },
    ],
    tags: ['Next.js', 'Strapi', 'WhatsApp'],
    color: 'blue',
    visual: 'corp',
  },
  {
    client: 'Tienda Andes',
    industry: 'Outdoor · Ecommerce',
    type: 'Ecommerce',
    summary: 'Migración de Shopify a WooCommerce + integración SII y despacho automático.',
    metrics: [
      { v: '+62%', l: 'ingresos' },
      { v: '-38%', l: 'carrito abandonado' },
      { v: 'SII', l: 'integrado' },
    ],
    tags: ['WooCommerce', 'Webpay', 'Chilexpress'],
    color: 'purple',
    visual: 'shop',
  },
  {
    client: 'Estudio Pérez & Asoc.',
    industry: 'Servicios legales',
    type: 'Landing + Sitio',
    summary: 'Landing para campaña SEM + sitio corporativo con SEO local en Providencia.',
    metrics: [
      { v: '#1', l: 'Google local' },
      { v: '+128%', l: 'consultas' },
      { v: '2.4x', l: 'conversión' },
    ],
    tags: ['Astro', 'GA4', 'Meta Ads'],
    color: 'green',
    visual: 'legal',
  },
  {
    client: 'Servicios Médicos Norte',
    industry: 'Salud · Multi-sucursal',
    type: 'Web App',
    summary: 'Plataforma de reserva de horas con login, pasarela de pago y panel de admin.',
    metrics: [
      { v: '12k+', l: 'reservas/mes' },
      { v: '99.9%', l: 'uptime' },
      { v: '4 suc.', l: 'integradas' },
    ],
    tags: ['React', 'Node', 'PostgreSQL'],
    color: 'amber',
    visual: 'app',
  },
];

export const OTHER_SERVICES: OtherService[] = [
  { t: 'Soluciones TI y Soporte', d: 'Google Workspace · Microsoft 365 · SAP B1', icon: '◈', href: '/servicios/soluciones-ti' },
  { t: 'Ciberseguridad', d: 'Hardening · Backups · Monitoreo', icon: '⛨', href: '/servicios/ciberseguridad' },
  { t: 'Inteligencia Artificial', d: 'Chatbots · Agentes · Automatización', icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'SEO y Marketing Digital', d: 'Posicionamiento · Ads · IA Search', icon: '↗', href: '/servicios/seo-marketing' },
  { t: 'Gestión de Bases de Datos', d: 'PostgreSQL · NoSQL · SAP HANA', icon: '◇', href: '/servicios/bases-de-datos' },
  { t: 'SAP Business One', d: 'Implementación · Soporte', icon: '◆', href: '/servicios/sap-business-one' },
];

export const WEB_FAQS: FAQItem[] = [
  {
    q: '¿Cuánto demora desarrollar el sitio?',
    a: 'Una landing toma 2 a 3 semanas. Un sitio corporativo autoadministrable, 4 a 6 semanas. Un ecommerce completo, 6 a 10 semanas. Una web app a medida, 8 a 16 semanas. En la propuesta entregamos un cronograma detallado con hitos por sprint.',
  },
  {
    q: '¿WordPress o desarrollo a medida?',
    a: 'Depende del proyecto. WordPress es ideal para sitios de contenido, blogs corporativos y ecommerce de catálogo medio (WooCommerce). Para sitios que requieren máxima performance, integraciones complejas o lógica a medida, recomendamos Astro, Next.js o React.',
  },
  {
    q: '¿El sitio queda optimizado para SEO?',
    a: 'Sí. Todo proyecto incluye SEO técnico: estructura semántica, metadatos, sitemap, Schema.org, Core Web Vitals, indexación correcta y velocidad de carga. Para posicionamiento orgánico continuo, ofrecemos un servicio aparte de SEO + contenidos.',
  },
  {
    q: '¿Puedo administrar el contenido yo mismo?',
    a: 'Sí. Entregamos el sitio con un CMS que permite editar textos, imágenes y crear nuevas páginas o entradas sin necesidad de tocar código. Incluye capacitación al equipo y documentación escrita.',
  },
  {
    q: '¿Integran pasarelas de pago chilenas?',
    a: 'Webpay (Transbank), MercadoPago, Flow y Khipu son las más comunes. También integramos SII para boleta y factura electrónica, despacho con Chilexpress, Starken y Bluexpress, y CRMs como HubSpot, Pipedrive o Salesforce.',
  },
  {
    q: '¿Ofrecen hosting y mantención?',
    a: 'Sí, ambos. Hosting en infraestructura optimizada (AWS, Vercel, Cloudflare) con SSL, backups diarios y monitoreo 24/7. La mantención mensual incluye actualizaciones, soporte directo con el equipo técnico y horas dedicadas a mejoras.',
  },
  {
    q: '¿Cómo se factura el proyecto?',
    a: 'Por hitos: comúnmente 40% al inicio (kickoff + diseño), 40% al avance (desarrollo) y 20% al lanzamiento. Sin cobros sorpresa: el monto de la propuesta es el monto final. Disponible factura empresa.',
  },
];
