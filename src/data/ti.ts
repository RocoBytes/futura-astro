// Data for /servicios/soluciones-ti

export interface TIWhyItem {
  n: string;
  t: string;
  d: string;
}

export interface TIArea {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  iconSvg: string;
}

export interface TIProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface TIToolGroup {
  g: string;
  items: string[];
  badge?: string;
}

export interface TICaseMetric {
  v: string;
  l: string;
}

export interface TICase {
  client: string;
  industry: string;
  type: string;
  summary: string;
  metrics: TICaseMetric[];
  tags: string[];
  color: 'purple' | 'blue' | 'green' | 'amber';
  visual: 'tickets' | 'workspace' | 'sap' | 'integral';
}

export interface TIColorEntry {
  a: string;
  b: string;
  border: string;
  accent: string;
}

export interface TIOtherService {
  t: string;
  d: string;
  icon: string;
  href: string;
}

export interface TIFAQItem {
  q: string;
  a: string;
}

// ── Data ──────────────────────────────────────────────────────────────────────

export const TI_WHY: TIWhyItem[] = [
  {
    n: '/01',
    t: 'Continuidad operativa',
    d: 'Un correo caído un lunes detiene a 80 personas. Mesa de ayuda con SLA medible y monitoreo proactivo evitan que el día se transforme en problema.',
  },
  {
    n: '/02',
    t: 'Seguridad sin fricción',
    d: 'MFA, políticas de acceso, respaldos y auditorías que protegen sin entorpecer. El usuario no nota la seguridad, pero está ahí.',
  },
  {
    n: '/03',
    t: 'Productividad real',
    d: 'Onboarding rápido de nuevos colaboradores, licencias bien asignadas y herramientas que conversan entre sí. Menos clicks, más trabajo hecho.',
  },
  {
    n: '/04',
    t: 'Costos visibles',
    d: 'Reportes mensuales de tickets, riesgos y mejoras. Sin sorpresas en la factura, sin licencias fantasma, sin proyectos que se eternizan.',
  },
];

export const TI_AREAS: TIArea[] = [
  {
    tag: 'Productividad',
    t: 'Microsoft 365',
    d: 'Administración completa de tenants M365: licencias, Exchange, Teams, SharePoint, OneDrive, Intune y políticas de seguridad.',
    feats: ['Onboarding usuarios', 'Exchange + Teams', 'Intune MDM'],
    time: 'Servicio mensual',
    iconSvg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="9" height="9" /><rect x="13" y="2" width="9" height="9" /><rect x="2" y="13" width="9" height="9" /><rect x="13" y="13" width="9" height="9" /></svg>',
  },
  {
    tag: 'Productividad',
    t: 'Google Workspace',
    d: 'Administración Google Workspace: Gmail corporativo, Drive, Meet, Calendar, Vault y políticas de seguridad por unidad organizativa.',
    feats: ['Gmail + Drive empresa', 'Vault + retención', 'Endpoint Management'],
    time: 'Servicio mensual',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>',
  },
  {
    tag: 'ERP',
    t: 'SAP Business One',
    d: 'Consultoría y soporte SAP B1: parametrización, reportes Crystal, queries SQL/HANA, TN, campos definidos y buenas prácticas operativas.',
    feats: ['SQL + SAP HANA', 'Crystal Reports', 'Validaciones + TN'],
    time: 'Por hora o paquete',
    featured: true,
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M7 8h10M7 12h10M7 16h6" /></svg>',
  },
  {
    tag: 'Soporte',
    t: 'Mesa de Ayuda',
    d: 'Service Desk con SLA medible, tickets por correo/WhatsApp/portal, escalamiento por prioridad y reportes mensuales de actividad.',
    feats: ['SLA < 2h promedio', 'Email · WhatsApp · portal', 'Reportes mensuales'],
    time: 'Soporte continuo',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>',
  },
];

export const TI_PROCESS: TIProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico TI',
    d: 'Levantamos usuarios, licencias, correo, seguridad, equipos, red y procesos. Sale un mapa actual y un plan priorizado.',
    out: 'Informe inicial',
  },
  {
    n: '02',
    t: 'Plan de trabajo y SLA',
    d: 'Definimos alcance, tiempos de respuesta y niveles de servicio. Lo que se cobra y lo que se entrega, claro desde el día uno.',
    out: 'Contrato + SLA',
  },
  {
    n: '03',
    t: 'Setup y migración',
    d: 'Onboarding al servicio, transferencia de conocimiento, ajustes a la infraestructura y configuración de la mesa de ayuda.',
    out: 'Operación lista',
  },
  {
    n: '04',
    t: 'Administración continua',
    d: 'Altas/bajas, permisos, MFA, políticas, auditoría, respaldos, monitoreo. Lo del día a día, hecho bien y a tiempo.',
    out: 'TI en marcha',
  },
  {
    n: '05',
    t: 'Mesa de ayuda',
    d: 'Tickets por email, WhatsApp o portal. SLA por prioridad. Escalamiento a especialistas cuando se necesita.',
    out: '< 2h SLA',
  },
  {
    n: '06',
    t: 'Reportes y mejoras',
    d: 'Reportes mensuales o trimestrales con tickets, riesgos detectados y propuestas de mejora. Transparencia con números.',
    out: 'Dashboard mensual',
  },
];

export const TI_TOOLS: TIToolGroup[] = [
  {
    g: 'Microsoft 365',
    items: ['Exchange Online', 'Teams', 'SharePoint', 'OneDrive', 'Intune', 'Defender', 'Power Automate'],
  },
  {
    g: 'Google Workspace',
    items: ['Gmail empresa', 'Drive Enterprise', 'Meet', 'Calendar', 'Vault', 'Endpoint Management', 'Admin Console'],
  },
  {
    g: 'SAP Business One',
    items: ['SAP B1 9.x / 10', 'SAP HANA', 'Microsoft SQL', 'Crystal Reports', 'TN · UDFs', 'Service Layer', 'DI API'],
    badge: 'Especialidad',
  },
  {
    g: 'Mesa de ayuda',
    items: ['Zendesk', 'Freshdesk', 'Jira Service Mgmt', 'HubSpot Service', 'WhatsApp Business', 'Portal cliente'],
  },
  {
    g: 'Monitoreo y RMM',
    items: ['Datto RMM', 'NinjaOne', 'ConnectWise', 'PRTG', 'Nagios', 'Grafana'],
  },
  {
    g: 'Identidad e Infra',
    items: ['Azure AD / Entra', 'Okta', 'Active Directory', 'Cisco Meraki', 'Fortinet', 'pfSense'],
  },
];

export const TI_COLOR_MAP: Record<string, TIColorEntry> = {
  purple: { a: 'rgba(198,154,255,.18)', b: 'rgba(122,73,247,.06)',  border: 'rgba(198,154,255,.3)',  accent: '#c69aff' },
  blue:   { a: 'rgba(122,161,255,.18)', b: 'rgba(74,108,247,.06)',  border: 'rgba(122,161,255,.3)',  accent: '#7aa1ff' },
  green:  { a: 'rgba(122,255,155,.16)', b: 'rgba(64,200,120,.05)',  border: 'rgba(122,255,155,.28)', accent: '#7aff9b' },
  amber:  { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)',  border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
};

export const TI_CASES: TICase[] = [
  {
    client: 'Distribuidora Cordillera',
    industry: 'Distribución B2B · 80 usuarios',
    type: 'M365 + Mesa de ayuda',
    summary: 'Migración a Microsoft 365 + service desk continuo. Centralizamos correo, Teams y SharePoint con SLA de 2 horas.',
    metrics: [
      { v: '1h 12m', l: 'tiempo medio' },
      { v: '99%', l: 'tickets en SLA' },
      { v: '80→0', l: 'incidentes/mes' },
    ],
    tags: ['Microsoft 365', 'Intune', 'Service Desk'],
    color: 'purple',
    visual: 'tickets',
  },
  {
    client: 'Estudio Pérez & Asoc.',
    industry: 'Legal · 25 abogados',
    type: 'Google Workspace',
    summary: 'Implementación Workspace + Vault para retención legal. Política de acceso por unidad organizativa y MDM en móviles.',
    metrics: [
      { v: '25/25', l: 'migrados' },
      { v: 'Vault', l: 'activo' },
      { v: '7 años', l: 'retención' },
    ],
    tags: ['Workspace', 'Vault', 'Endpoint Mgmt'],
    color: 'blue',
    visual: 'workspace',
  },
  {
    client: 'Comercial Andes Sur',
    industry: 'Retail · 4 sucursales',
    type: 'SAP Business One',
    summary: 'Consultoría continua SAP B1: nuevos reportes Crystal, queries de gestión y validaciones para reducir errores de digitación.',
    metrics: [
      { v: '-78%', l: 'errores boleta' },
      { v: '14', l: 'reportes nuevos' },
      { v: 'HANA', l: 'optimizado' },
    ],
    tags: ['SAP B1', 'Crystal', 'HANA'],
    color: 'green',
    visual: 'sap',
  },
  {
    client: 'Constructora Renval',
    industry: 'Construcción · 200+ empleados',
    type: 'TI integral',
    summary: 'Outsourcing completo: M365, equipos, red, mesa de ayuda y reportes ejecutivos mensuales para el gerente general.',
    metrics: [
      { v: '$18M', l: 'ahorro/año' },
      { v: '200+', l: 'usuarios' },
      { v: '24/7', l: 'cobertura' },
    ],
    tags: ['M365', 'Meraki', 'NinjaOne'],
    color: 'amber',
    visual: 'integral',
  },
];

export const TI_OTHER_SERVICES: TIOtherService[] = [
  { t: 'Desarrollo Web y Ecommerce', d: 'Sitios · Ecommerce · Web Apps', icon: '◐', href: '/servicios/desarrollo-web' },
  { t: 'Ciberseguridad', d: 'Hardening · MFA · Monitoreo 24/7', icon: '⛨', href: '/servicios/ciberseguridad' },
  { t: 'Inteligencia Artificial', d: 'Chatbots · Agentes · Automatización', icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'SEO y Marketing Digital', d: 'Posicionamiento · Ads · IA Search', icon: '↗', href: '/servicios/seo-marketing' },
  { t: 'Gestión de Bases de Datos', d: 'PostgreSQL · NoSQL · SAP HANA', icon: '◇', href: '/servicios/bases-de-datos' },
  { t: 'SAP Business One', d: 'Implementación · Soporte', icon: '◆', href: '/servicios/sap-business-one' },
];

export const TI_FAQS: TIFAQItem[] = [
  {
    q: '¿Reemplazan al área TI interna o la complementan?',
    a: 'Ambas modalidades. En empresas pequeñas y medianas operamos como área TI completa. En empresas con equipo interno actuamos como segundo nivel, especialistas en M365/Workspace/SAP B1 o cobertura fuera de horario. Definimos el modelo en el diagnóstico inicial.',
  },
  {
    q: '¿Cuál es el SLA real de la mesa de ayuda?',
    a: 'Prioridad alta: respuesta menor a 2 horas y resolución en 4 horas. Prioridad media: respuesta en 4 horas, resolución mismo día. Prioridad baja: 1 día hábil. El 98% de los tickets se cierran dentro del SLA acordado, con reporte mensual para validarlo.',
  },
  {
    q: '¿Cómo manejan emergencias fuera de horario?',
    a: 'Tenemos turno on-call 24/7 para incidentes críticos (correo caído, sistemas inaccesibles, brecha de seguridad). En planes superiores incluye monitoreo proactivo con alertas automáticas que activan al equipo antes que el cliente se entere.',
  },
  {
    q: '¿Trabajan con SAP Business One en versiones antiguas?',
    a: 'Sí, desde SAP B1 9.x hasta 10. Realizamos consultoría de operación, queries SQL/HANA, reportes Crystal, programación de Transaction Notifications (TN), creación de campos definidos por usuario (UDF) y validaciones. También acompañamos migraciones de Microsoft SQL a SAP HANA.',
  },
  {
    q: '¿Qué incluye el reporte mensual?',
    a: 'Total de tickets por prioridad y tiempo de resolución, comparativo vs mes anterior, riesgos detectados, propuestas de mejora, estado de licencias y respaldos, y plan de acción para el mes siguiente. Una página ejecutiva para gerencia y un detalle técnico para TI.',
  },
  {
    q: '¿Pueden tomar el servicio si ya tenemos un proveedor actual?',
    a: 'Sí. Hacemos transición ordenada con traspaso de conocimiento, documentación de la operación actual y onboarding sin downtime. Nos hemos cambiado a más de 30 clientes desde otro proveedor sin interrupción del servicio.',
  },
  {
    q: '¿Cómo se factura el outsourcing TI?',
    a: 'Mensualidad fija por rango de usuarios y alcance acordado. Para SAP B1, paquete de horas mensual o por proyecto. Sin cobros por ticket ni "minutos extra": lo que está en el contrato es lo que se factura. Disponible factura empresa.',
  },
];
