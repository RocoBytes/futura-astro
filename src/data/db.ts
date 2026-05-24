// Data for /servicios/bases-de-datos
// Accent: amber #ffb648 + cyan-teal #5ee5d8

export interface WhyItem {
  n: string;
  t: string;
  d: string;
}

export interface Area {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  badge?: string;
  iconSVG: string;
}

export interface ProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface ToolGroup {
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
  color: 'amber' | 'teal' | 'mint' | 'gold';
  visual: 'hana' | 'supabase' | 'mongo' | 'wordpress';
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

// ── Data ─────────────────────────────────────────────────────────────────────

export const DB_WHY: WhyItem[] = [
  {
    n: '/01',
    t: 'Sus datos son su negocio',
    d: 'Ventas, clientes, productos, historial — todo vive en una base de datos. Cuidarla bien no es un gasto técnico, es proteger el activo más valioso de la empresa.',
  },
  {
    n: '/02',
    t: 'Tranquilidad ante caídas',
    d: 'Respaldos automáticos diarios, copias en frío fuera de la nube y planes de recuperación probados. Si algo falla, volvemos a la última hora — no al último mes.',
  },
  {
    n: '/03',
    t: 'Velocidad que se siente',
    d: 'Cuando una consulta tarda 12 segundos, su equipo deja de usarla. Optimizar índices, reescribir queries y ajustar el motor convierte minutos en segundos.',
  },
  {
    n: '/04',
    t: 'Factura cloud bajo control',
    d: 'AWS, GCP y Supabase facturan por uso. Sin gestión, los costos crecen sin sentido. Auditamos, ajustamos tamaños y eliminamos lo que ya no aporta.',
  },
];

export const DB_AREAS: Area[] = [
  {
    tag: 'Relacional',
    t: 'PostgreSQL & MySQL',
    d: 'Las bases más usadas del mundo, administradas por gente que las usa todos los días. Supabase, Neon, RDS y entornos propios — todo igual de cuidado.',
    feats: ['PostgreSQL · Supabase · Neon', 'MySQL · MariaDB · WordPress', 'Replicación · alta disponibilidad'],
    time: 'Plan mensual',
    iconSVG: '<ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />',
  },
  {
    tag: 'Enterprise',
    t: 'Oracle & SAP HANA',
    d: 'Bases empresariales de misión crítica. Equipo certificado en Oracle Database y SAP HANA S/4 — los motores detrás de ERPs y procesos contables exigentes.',
    feats: ['Oracle Database (certificado)', 'SAP HANA S/4 (certificado)', 'Tuning · PL/SQL · migraciones'],
    time: 'Proyecto o continuo',
    featured: true,
    badge: '★ Certificados',
    iconSVG: '<path d="M12 2L3 7l9 5 9-5-9-5z" /><path d="M3 12l9 5 9-5" /><path d="M3 17l9 5 9-5" />',
  },
  {
    tag: 'NoSQL',
    t: 'MongoDB',
    d: 'Cuando los datos no caben en tablas: catálogos, logs, eventos, perfiles de usuario. Diseño de colecciones, índices y agregaciones — Atlas o auto-hospedado.',
    feats: ['MongoDB Atlas · self-hosted', 'Modelado de documentos', 'Sharding · replica sets'],
    time: 'Plan mensual',
    iconSVG: '<path d="M12 2c-.5 4 2 7 2 11s-2 7-2 9c0-2-2-5-2-9s2-7 2-11z" fill="currentColor" stroke="none" />',
  },
  {
    tag: 'Cloud',
    t: 'AWS & Google Cloud',
    d: 'RDS, Aurora, Cloud SQL, BigQuery, Firestore — sabemos qué motor elegir y, sobre todo, qué tamaño contratar para no pagar de más. Certificados en ambas nubes.',
    feats: ['AWS RDS · Aurora · DynamoDB', 'GCP Cloud SQL · BigQuery', 'Auditoría y reducción de costos'],
    time: 'Proyecto o continuo',
    iconSVG: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />',
  },
];

export const DB_PROCESS: ProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico gratis',
    d: 'Revisamos su base actual: tamaño, motor, respaldos, consultas lentas y costos. Sale un informe con riesgos detectados y acciones priorizadas.',
    out: 'Informe inicial',
  },
  {
    n: '02',
    t: 'Plan y SLA',
    d: 'Acordamos qué cuidamos, con qué frecuencia y qué tiempos de respuesta. Sin letra chica: lo que firmamos es lo que entregamos.',
    out: 'Contrato + SLA',
  },
  {
    n: '03',
    t: 'Respaldos al día',
    d: 'Configuramos respaldos automáticos diarios, copias en frío y un plan de recuperación. Lo más importante primero: que sus datos nunca se pierdan.',
    out: 'Backups OK',
  },
  {
    n: '04',
    t: 'Optimización',
    d: 'Identificamos las consultas que más demoran, mejoramos índices, reescribimos queries y ajustamos el motor. Reportes que tardaban minutos pasan a segundos.',
    out: 'Hasta 3× más rápido',
  },
  {
    n: '05',
    t: 'Monitoreo 24/7',
    d: 'Alertas automáticas si la base se llena, se ralentiza o se cae. Resolvemos antes que afecte a su equipo — muchas veces antes que alguien lo note.',
    out: 'Alertas activas',
  },
  {
    n: '06',
    t: 'Reporte mensual',
    d: 'Informe ejecutivo con uptime, tiempos de respuesta, respaldos validados, costos cloud y mejoras del mes. Una página para gerencia, detalle para TI.',
    out: 'Dashboard mensual',
  },
];

export const DB_TOOLS: ToolGroup[] = [
  {
    g: 'PostgreSQL · Familia',
    items: ['PostgreSQL 14/15/16', 'Supabase', 'Neon.tech', 'AWS Aurora Postgres', 'Cloud SQL Postgres', 'pgBouncer', 'TimescaleDB'],
  },
  {
    g: 'MySQL · MariaDB · WordPress',
    items: ['MySQL 8', 'MariaDB 10/11', 'AWS RDS MySQL', 'WordPress / WooCommerce', 'PlanetScale', 'phpMyAdmin', 'Percona'],
  },
  {
    g: 'NoSQL',
    items: ['MongoDB 6/7', 'MongoDB Atlas', 'Redis', 'DynamoDB', 'Firestore', 'Cloudflare D1'],
  },
  {
    g: 'Enterprise',
    items: ['Oracle Database 19c/23ai', 'SAP HANA · S/4', 'PL/SQL', 'Oracle Cloud', 'SAP B1 SQL/HANA', 'Crystal Reports'],
    badge: 'Certificados',
  },
  {
    g: 'AWS · Google Cloud',
    items: ['AWS RDS · Aurora', 'AWS DynamoDB · Redshift', 'GCP Cloud SQL', 'GCP BigQuery', 'GCP Firestore', 'IAM · backups'],
    badge: 'Certificados',
  },
  {
    g: 'Herramientas',
    items: ['DBeaver', 'TablePlus', 'pgAdmin', 'MongoDB Compass', 'Grafana', 'Datadog', 'pg_dump · mysqldump'],
  },
];

export const DB_COLOR_MAP: Record<string, ColorEntry> = {
  amber: { a: 'rgba(255,182,72,.18)',  b: 'rgba(255,140,40,.06)',  border: 'rgba(255,182,72,.3)',   accent: '#ffb648' },
  teal:  { a: 'rgba(94,229,216,.18)',  b: 'rgba(40,180,200,.06)',  border: 'rgba(94,229,216,.3)',   accent: '#5ee5d8' },
  mint:  { a: 'rgba(122,255,155,.16)', b: 'rgba(64,200,120,.05)',  border: 'rgba(122,255,155,.28)', accent: '#7aff9b' },
  gold:  { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)',  border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
};

export const DB_CASES: Case[] = [
  {
    client: 'Comercial Andes Sur',
    industry: 'Retail · 4 sucursales',
    type: 'SAP HANA + Oracle',
    summary: 'Migración SAP B1 desde Microsoft SQL hacia HANA con tuning de queries críticas. Reportes contables que tardaban minutos ahora cargan al instante.',
    metrics: [
      { v: '24×', l: 'más rápido' },
      { v: '0', l: 'downtime' },
      { v: '14', l: 'reportes' },
    ],
    tags: ['SAP HANA', 'Oracle', 'Tuning'],
    color: 'amber',
    visual: 'hana',
  },
  {
    client: 'Tienda Pacífico',
    industry: 'Ecommerce · 12k SKUs',
    type: 'PostgreSQL · Supabase',
    summary: 'Migración desde MySQL compartido a Supabase con índices optimizados y replicación lectora. Black Friday sin caídas — la primera vez en 3 años.',
    metrics: [
      { v: '3.2×', l: 'queries' },
      { v: '99.99%', l: 'uptime BF' },
      { v: '−42%', l: 'costo DB' },
    ],
    tags: ['Supabase', 'PostgreSQL', 'Migración'],
    color: 'teal',
    visual: 'supabase',
  },
  {
    client: 'Logística Maipú',
    industry: 'Operador logístico · 200+ trk',
    type: 'MongoDB + AWS',
    summary: 'Bodega de eventos en tiempo real para tracking de flota. MongoDB Atlas con sharding por región y backup en S3. 8M de documentos al mes, sin lag.',
    metrics: [
      { v: '8M', l: 'docs/mes' },
      { v: '< 50ms', l: 'lectura' },
      { v: 'S3', l: 'cold backup' },
    ],
    tags: ['MongoDB', 'AWS', 'Sharding'],
    color: 'mint',
    visual: 'mongo',
  },
  {
    client: 'Constructora Renval',
    industry: 'Construcción · 200+ empleados',
    type: 'WordPress + MariaDB',
    summary: 'Sitio WordPress de 8 años con base de 9 GB lenta y sin respaldos. Limpiamos, indexamos y configuramos backups diarios en GCP. Carga 5× más rápida.',
    metrics: [
      { v: '5×', l: 'más rápido' },
      { v: '−68%', l: 'tamaño DB' },
      { v: 'Diario', l: 'backups GCP' },
    ],
    tags: ['MariaDB', 'WordPress', 'GCP'],
    color: 'gold',
    visual: 'wordpress',
  },
];

export const DB_FAQS: FAQItem[] = [
  {
    q: 'No soy técnico — ¿igual puedo contratar este servicio?',
    a: 'Sí, justamente para usted está pensado. No le pediremos que entienda de motores ni consultas. Tenemos una persona de contacto que le habla en términos de negocio (uptime, respaldo, velocidad, costo) y un reporte mensual sin tecnicismos. Si tiene equipo TI, lo coordinamos en paralelo; si no lo tiene, somos su DBA externo.',
  },
  {
    q: '¿Qué pasa si mi base se cae fuera de horario?',
    a: 'Monitoreo automático 24/7 con alertas a nuestro equipo de turno. La mayoría de los incidentes los resolvemos antes que afecten a su operación — muchas veces antes que su equipo se dé cuenta. Para emergencias críticas tenemos respuesta en menos de 30 minutos los 365 días del año.',
  },
  {
    q: '¿Trabajan con WordPress aunque sea sitio chico?',
    a: 'Sí. WordPress y MySQL/MariaDB son una de nuestras especialidades. Limpiamos tablas infladas, optimizamos consultas pesadas y configuramos respaldos automáticos. Tenemos planes desde sitios pequeños hasta tiendas WooCommerce con miles de productos.',
  },
  {
    q: '¿Por qué Supabase o Neon en vez de un servidor propio?',
    a: 'Para la mayoría de las empresas chilenas, una base administrada (Supabase, Neon, AWS RDS, Cloud SQL) es más barata, más segura y más rápida que mantener un servidor propio. No hay parches del sistema operativo, los respaldos vienen incluidos y escala sola. Asesoramos cuándo conviene cada modelo.',
  },
  {
    q: '¿Qué incluye el reporte mensual?',
    a: 'Una página ejecutiva para gerencia (uptime, incidentes, costos cloud, ahorros logrados) y un detalle técnico para TI (queries optimizadas, índices nuevos, respaldos validados, alertas atendidas). Sin sorpresas en la factura, sin trabajo invisible.',
  },
  {
    q: '¿Tienen certificaciones oficiales?',
    a: 'Sí. Contamos con certificaciones vigentes en Oracle Database, SAP HANA S/4, AWS y Google Cloud Platform. Para PostgreSQL, MySQL/MariaDB y MongoDB trabajamos con el equipo certificado en proveedores cloud (Supabase, Neon, Atlas, RDS, Cloud SQL). Las credenciales se entregan al firmar el contrato.',
  },
  {
    q: '¿Cómo se factura el servicio?',
    a: 'Mensualidad fija según volumen de datos y nivel de SLA. Para proyectos puntuales (migración, optimización, modelado), presupuesto cerrado con hitos. Sin cobros por consulta ni "horas extras escondidas": lo que está en el contrato es lo que se factura. Factura empresa disponible.',
  },
];

export const DB_OTHER: OtherService[] = [
  { t: 'Desarrollo Web y Ecommerce', d: 'Sitios · Ecommerce · Web Apps',     icon: '◐', href: '/servicios/desarrollo-web' },
  { t: 'Soluciones Informáticas',    d: 'Outsourcing TI · M365 · SAP B1',   icon: '◑', href: '/servicios/soluciones-ti' },
  { t: 'Ciberseguridad',             d: 'Hardening · MFA · Monitoreo 24/7', icon: '⛨', href: '/servicios/ciberseguridad' },
  { t: 'Inteligencia Artificial',    d: 'Chatbots · Agentes · Automatización', icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'SEO y Marketing Digital',    d: 'Posicionamiento · Ads · IA Search', icon: '↗', href: '/servicios/seo-marketing' },
  { t: 'SAP Business One',           d: 'Implementación · Soporte',          icon: '◆', href: '/servicios/sap-business-one' },
];
