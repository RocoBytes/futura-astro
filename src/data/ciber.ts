// Data for /servicios/ciberseguridad

export interface WhyItem {
  n: string;
  t: string;
  d: string;
}

export interface ServiceType {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  badge?: string;
  iconPaths: string[];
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
  color: 'blue' | 'purple' | 'green' | 'amber';
  visual: 'mfa' | 'backup' | 'awareness' | 'monitor';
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

export const CIBER_WHY: WhyItem[] = [
  {
    n: '/01',
    t: 'Un incidente no avisa',
    d: 'Phishing, ransomware y fugas no llegan con calendario. El 60% de las pymes que sufre un ataque grave cierra dentro de los 6 meses siguientes.',
  },
  {
    n: '/02',
    t: 'El correo es la puerta',
    d: '9 de cada 10 ataques entran por email. MFA, antiphishing y políticas de acceso condicional son la primera y mejor inversión.',
  },
  {
    n: '/03',
    t: 'Sus datos, su negocio',
    d: 'Listas de clientes, facturación, contratos, propiedad intelectual. Una fuga afecta operación, confianza y obligaciones legales.',
  },
  {
    n: '/04',
    t: 'Prevenir es más barato',
    d: 'Detener la empresa un día puede costar 10x más que el plan de ciberseguridad anual. La pregunta no es si conviene, es cuándo empezar.',
  },
];

export const CIBER_TYPES: ServiceType[] = [
  {
    tag: 'Identidad',
    t: 'Hardening + MFA',
    d: 'Endurecimiento de Microsoft 365 o Google Workspace. MFA obligatorio, políticas de acceso condicional y administración de privilegios.',
    feats: ['MFA + biometría', 'Conditional Access', 'Privileged access'],
    time: 'Implementación 1 a 2 sem.',
    iconPaths: [
      'M3 11h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V11z',
      'M7 11V7a5 5 0 0 1 10 0v4',
    ],
  },
  {
    tag: 'Correo',
    t: 'Antiphishing & Email Security',
    d: 'Filtros antispam/antiphishing avanzados, DMARC/SPF/DKIM bien configurados y simulaciones de phishing al equipo.',
    feats: ['DMARC + SPF + DKIM', 'Filtros avanzados', 'Phishing simulado'],
    time: 'Setup 1 sem.',
    featured: true,
    badge: '★ Más urgente',
    iconPaths: [
      'M3 5h18v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z',
      'M3 7l9 7 9-7',
    ],
  },
  {
    tag: 'Continuidad',
    t: 'Backups & Disaster Recovery',
    d: 'Política de respaldos 3-2-1, pruebas periódicas de restauración y plan de recuperación con tiempos objetivo definidos.',
    feats: ['Regla 3-2-1', 'Pruebas mensuales', 'RTO + RPO definidos'],
    time: 'Setup 1 a 2 sem.',
    iconPaths: [
      'M3 5a9 3 0 1 0 18 0 9 3 0 1 0-18 0',
      'M3 5v6c0 1.657 4.03 3 9 3s9-1.343 9-3V5',
      'M3 11v6c0 1.657 4.03 3 9 3s9-1.343 9-3v-6',
    ],
  },
  {
    tag: 'Respuesta',
    t: 'Monitoreo & Respuesta',
    d: 'Monitoreo 24/7 con alertas en tiempo real, protocolo de respuesta a incidentes con SLA y simulaciones de crisis.',
    feats: ['Alertas 24/7', 'SLA < 4 horas', 'Post-mortem incluido'],
    time: 'Servicio continuo',
    iconPaths: [
      'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z',
      'M9 12l2 2 4-4',
    ],
  },
];

export const CIBER_PROCESS: ProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico de riesgo',
    d: 'Evaluamos identidades, correo, dispositivos, permisos, backups y procesos. Sale un mapa de riesgo priorizado.',
    out: 'Informe + riesgos',
  },
  {
    n: '02',
    t: 'Plan por prioridades',
    d: 'Roadmap por impacto vs esfuerzo. Primero lo que más expone, después lo que más vale. Sin gastar de más.',
    out: 'Roadmap 90 días',
  },
  {
    n: '03',
    t: 'Hardening e implementación',
    d: 'MFA obligatorio, políticas de acceso condicional, hardening de correo, filtros, administración de privilegios.',
    out: 'Controles activos',
  },
  {
    n: '04',
    t: 'Capacitación y simulaciones',
    d: 'Concientización al equipo, simulaciones de phishing y entrenamiento periódico. La gente es la primera línea.',
    out: 'Equipo entrenado',
  },
  {
    n: '05',
    t: 'Monitoreo y alertas',
    d: 'Registros centralizados, alertas en tiempo real y revisión semanal. Si algo se sale del patrón, lo vemos.',
    out: 'Monitoreo 24/7',
  },
  {
    n: '06',
    t: 'Respuesta a incidentes',
    d: 'Protocolo con roles, pasos y SLA. Si pasa algo, sabemos qué hacer en minutos, no en horas.',
    out: 'SLA < 4 horas',
  },
];

export const CIBER_TOOLS: ToolGroup[] = [
  {
    g: 'Identidad y MFA',
    items: ['Azure AD', 'Microsoft Entra', 'Okta', 'Duo', 'YubiKey', 'Authenticator'],
  },
  {
    g: 'Email Security',
    items: ['Microsoft Defender for O365', 'Google Workspace Security', 'Proofpoint', 'Mimecast', 'DMARC', 'SPF + DKIM'],
  },
  {
    g: 'Endpoint y Antivirus',
    items: ['Microsoft Defender', 'CrowdStrike', 'SentinelOne', 'Bitdefender', 'ESET'],
  },
  {
    g: 'Backups y DR',
    items: ['Veeam', 'Acronis', 'AWS Backup', 'Azure Backup', 'Datto', 'Synology'],
  },
  {
    g: 'Monitoreo y SIEM',
    items: ['Microsoft Sentinel', 'Wazuh', 'Splunk', 'Datadog', 'Cloudflare', 'Sentry'],
    badge: 'SOC 24/7',
  },
  {
    g: 'Concientización',
    items: ['KnowBe4', 'Hoxhunt', 'Proofpoint Security Awareness', 'Phishing simulado', 'Capacitación in-company'],
  },
];

export const CS_COLOR_MAP: Record<string, ColorEntry> = {
  blue:   { a: 'rgba(122,161,255,.18)', b: 'rgba(74,108,247,.06)',  border: 'rgba(122,161,255,.3)',  accent: '#7aa1ff' },
  purple: { a: 'rgba(198,154,255,.18)', b: 'rgba(122,73,247,.06)',  border: 'rgba(198,154,255,.3)',  accent: '#c69aff' },
  green:  { a: 'rgba(122,255,155,.16)', b: 'rgba(64,200,120,.05)',  border: 'rgba(122,255,155,.28)', accent: '#7aff9b' },
  amber:  { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)',  border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
};

export const CIBER_CASES: Case[] = [
  {
    client: 'Distribuidora Cordillera',
    industry: 'Distribución B2B · 80 empleados',
    type: 'Hardening + MFA',
    summary: 'Implementamos MFA en M365 y bloqueamos un intento real de ransomware tras phishing al área de finanzas.',
    metrics: [
      { v: '0', l: 'incidentes' },
      { v: '100%', l: 'MFA activo' },
      { v: '+38pts', l: 'secure score' },
    ],
    tags: ['Microsoft 365', 'Conditional Access', 'Defender'],
    color: 'green',
    visual: 'mfa',
  },
  {
    client: 'Servicios Médicos Norte',
    industry: 'Salud · 4 sucursales',
    type: 'Compliance + DR',
    summary: 'Plan de continuidad operacional con backups en la nube, pruebas mensuales y cumplimiento Ley 21.663.',
    metrics: [
      { v: '< 2h', l: 'RTO objetivo' },
      { v: '12 TB', l: 'respaldados' },
      { v: '21.663', l: 'cumplido' },
    ],
    tags: ['Veeam', 'AWS Backup', 'Sentinel'],
    color: 'blue',
    visual: 'backup',
  },
  {
    client: 'Estudio Pérez & Asoc.',
    industry: 'Legal · 25 abogados',
    type: 'Concientización',
    summary: 'Capacitación + simulaciones trimestrales de phishing. Pasamos de 38% click rate a 3% en seis meses.',
    metrics: [
      { v: '-92%', l: 'click rate' },
      { v: '25/25', l: 'capacitados' },
      { v: '4 ciclos', l: 'al año' },
    ],
    tags: ['KnowBe4', 'Phishing sim', 'Awareness'],
    color: 'amber',
    visual: 'awareness',
  },
  {
    client: 'Constructora Renval',
    industry: 'Construcción · 200+ empleados',
    type: 'Monitoreo 24/7',
    summary: 'SOC gestionado con alertas en tiempo real. Detectamos y contenemos 14 incidentes en el primer año.',
    metrics: [
      { v: '24/7', l: 'monitoreo' },
      { v: '14', l: 'contenidos' },
      { v: '< 4h', l: 'SLA' },
    ],
    tags: ['Wazuh', 'Sentinel', 'CrowdStrike'],
    color: 'purple',
    visual: 'monitor',
  },
];

export const CIBER_FAQS: FAQItem[] = [
  {
    q: '¿Por dónde empezamos si nunca hemos invertido en seguridad?',
    a: 'Por el diagnóstico de riesgo. En 1-2 semanas evaluamos identidades, correo, accesos, backups y procesos, y entregamos un roadmap priorizado. Lo primero que activamos siempre es MFA y políticas básicas, que cubren el 80% del riesgo con bajo costo.',
  },
  {
    q: '¿Cuánto demora una implementación típica?',
    a: 'Para una pyme estándar (M365 o Workspace, 20-100 usuarios), el setup base toma 2 a 4 semanas: diagnóstico, MFA, hardening de correo, capacitación y backups. Luego entra el monitoreo continuo y los ciclos de mejora trimestrales.',
  },
  {
    q: '¿Trabajan con Microsoft 365 y Google Workspace?',
    a: 'Sí, en ambos hacemos hardening completo. Microsoft 365 con Conditional Access, Defender y Sentinel; Google Workspace con Context-Aware Access y Security Center. Si tiene infraestructura mixta o entornos on-premise, también los cubrimos.',
  },
  {
    q: '¿Qué pasa si nos atacan estando ustedes a cargo?',
    a: 'Activamos el protocolo de respuesta a incidentes: contención inmediata, análisis forense, comunicación con stakeholders y restauración desde backups. SLA de respuesta menor a 4 horas, con post-mortem y plan correctivo entregado al cierre.',
  },
  {
    q: '¿Tienen experiencia con compliance (ISO 27001, Ley 21.663)?',
    a: 'Sí. Acompañamos a empresas que necesitan cumplir Ley 21.663 (protección de datos), ISO 27001, normativa SBIF/CMF para fintech y certificaciones específicas del sector salud. Entregamos evidencias auditables de cada control.',
  },
  {
    q: '¿La capacitación al equipo funciona realmente?',
    a: 'Sí, y es la inversión con mejor retorno. En nuestros casos, el click rate en phishing simulado baja de 30-40% inicial a menos de 5% en 6 meses, con capacitación trimestral y simulaciones realistas. La gente bien entrenada es la primera y mejor defensa.',
  },
  {
    q: '¿Cómo se factura el servicio?',
    a: 'Dos modalidades: proyecto (diagnóstico + setup, facturado por hitos) y servicio continuo (mensualidad fija con SLA y horas dedicadas). Para empresas medianas, la mensualidad suele ir entre 30 y 80 UF según tamaño y criticidad. Sin cobros sorpresa: lo de la propuesta es lo facturado.',
  },
];

export const CIBER_OTHER: OtherService[] = [
  { t: 'Desarrollo Web y Ecommerce', d: 'Sitios · Ecommerce · Web Apps', icon: '◐', href: '/servicios/desarrollo-web' },
  { t: 'Soluciones TI y Soporte', d: 'Google Workspace · Microsoft 365 · SAP B1', icon: '◈', href: '/servicios/soluciones-ti' },
  { t: 'Inteligencia Artificial', d: 'Chatbots · Agentes · Automatización', icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'SEO y Marketing Digital', d: 'Posicionamiento · Ads · IA Search', icon: '↗', href: '/servicios/seo-marketing' },
  { t: 'Gestión de Bases de Datos', d: 'PostgreSQL · NoSQL · SAP HANA', icon: '◇', href: '/servicios/bases-de-datos' },
  { t: 'SAP Business One', d: 'Implementación · Soporte', icon: '◆', href: '/servicios/sap-business-one' },
];
