export interface SMWhyItem {
  n: string;
  t: string;
  d: string;
}

export interface SMPillar {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  iconSvg: string;
}

export interface SMUseCase {
  cat: string;
  t: string;
  d: string;
  metric: string;
}

export interface SMProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface SMStackGroup {
  g: string;
  items: string[];
  badge?: string;
}

export interface SMCaseMetric {
  v: string;
  l: string;
}

export interface SMCase {
  client: string;
  industry: string;
  type: string;
  summary: string;
  metrics: SMCaseMetric[];
  tags: string[];
  color: 'lime' | 'magenta' | 'amber' | 'cyan';
  visual: 'serp' | 'local' | 'aio' | 'cro';
}

export interface SMColorEntry {
  a: string;
  b: string;
  border: string;
  accent: string;
}

export interface SMSynergyItem {
  t: string;
  d: string;
  icon: string;
  accent: string;
  href: string;
}

export interface SMOtherService {
  t: string;
  d: string;
  icon: string;
  href: string;
}

export interface SMFAQItem {
  q: string;
  a: string;
}

export const SM_WHY: SMWhyItem[] = [
  {
    n: '/01',
    t: 'El tráfico cambió: Google y ahora también IA',
    d: 'Sus clientes preguntan a ChatGPT, Perplexity y a las AI Overviews antes de hacer clic. Si su marca no aparece en esas respuestas, no existe en la decisión.',
  },
  {
    n: '/02',
    t: 'SEO técnico, no solo "palabras clave"',
    d: 'Velocidad, Core Web Vitals, indexación, datos estructurados y arquitectura. Sin las bases técnicas, ningún contenido posiciona — y los modelos de IA no lo van a citar.',
  },
  {
    n: '/03',
    t: 'Pauta cuando conviene, no por defecto',
    d: 'Google Ads y Meta Ads son palancas, no estrategias. Las activamos para acelerar resultados mientras el SEO madura, con landing pages y tracking propios.',
  },
  {
    n: '/04',
    t: 'KPI reales, no métricas de vanidad',
    d: 'Reportamos leads calificados, ventas atribuidas y costo por adquisición. Las impresiones y los seguidores son indicadores — no son el resultado.',
  },
];

export const SM_PILLARS: SMPillar[] = [
  {
    tag: 'Bases',
    t: 'SEO técnico + on-page',
    d: 'Velocidad, indexación, Schema.org, arquitectura interna y Core Web Vitals. Lo que Google lee antes de cualquier contenido — y la base mínima para que su sitio compita.',
    feats: ['Auditoría 200+ puntos', 'PageSpeed 90+', 'Datos estructurados'],
    time: 'Quick wins en 2–4 sem',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
  },
  {
    tag: 'Autoridad',
    t: 'Contenidos + E-E-A-T',
    d: 'Calendario editorial por intención de búsqueda, optimización semántica y señales de autoridad (E-E-A-T). Contenido que responde mejor que el de la competencia, en su voz.',
    feats: ['Keyword research profundo', 'Briefs editoriales', 'Linkbuilding ético'],
    time: 'Cadencia mensual',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6M8 9h2"/></svg>',
  },
  {
    tag: 'IA · GEO/AEO',
    t: 'Optimización para búsqueda con IA',
    d: 'Estructuramos su contenido para ser citado en AI Overviews, ChatGPT Search, Perplexity y Gemini. FAQs, Schema, claridad semántica y monitoreo de citas — el nuevo SEO.',
    feats: ['Tracking AI Overviews', 'FAQs + Schema FAQPage', 'Llms.txt + AI-friendly'],
    time: 'Servicio mensual',
    featured: true,
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1.5L12 2z"/></svg>',
  },
  {
    tag: 'Performance',
    t: 'Google Ads · Meta Ads · LinkedIn',
    d: 'Campañas con landing pages dedicadas, tracking server-side y enfoque ROAS. Acelera resultados mientras el SEO madura — y se apaga cuando deja de convenir.',
    feats: ['Google Ads · Meta · LinkedIn', 'Landing pages CRO', 'Tracking server-side'],
    time: 'Activación 5–10 días',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>',
  },
];

export const SM_USECASES: SMUseCase[] = [
  {
    cat: 'Auditoría',
    t: 'Diagnóstico SEO + competitivo',
    d: '+200 puntos revisados: técnico, contenido, autoridad, AI Search. Plan priorizado por impacto, no por orden alfabético.',
    metric: 'Entregable en 5 días',
  },
  {
    cat: 'Local',
    t: 'SEO Local + Google Business',
    d: 'Posicionamiento en mapas y "cerca de mí". Fichas optimizadas, reseñas, fotos y citas locales para captar demanda territorial.',
    metric: '3x llamadas desde mapas',
  },
  {
    cat: 'GEO/AEO',
    t: 'Aparecer en respuestas con IA',
    d: 'Optimizamos su contenido para AI Overviews, ChatGPT Search y Perplexity. Monitoreo de cuándo y cómo citan su marca.',
    metric: 'Citas medibles mensuales',
  },
  {
    cat: 'Performance',
    t: 'Google Ads + Meta Ads',
    d: 'Campañas de búsqueda, performance max, social ads. Landing pages dedicadas con tracking server-side y atribución correcta.',
    metric: '−42% CPL promedio',
  },
  {
    cat: 'CRO',
    t: 'Optimización de conversión',
    d: 'Heatmaps, sesiones grabadas, A/B testing. Mejor convertir el tráfico que tiene que duplicarlo — y suele ser más barato.',
    metric: '+18 a +60% conversión',
  },
  {
    cat: 'Tracking',
    t: 'Analítica GA4 + servidor',
    d: 'GTM, GA4, Meta CAPI, tracking server-side. Reportes mensuales con leads, ventas y ROAS — no impresiones sueltas.',
    metric: 'Reportes accionables',
  },
];

export const SM_PROCESS: SMProcessStep[] = [
  {
    n: '01', t: 'Auditoría + competencia',
    d: 'Técnica (Core Web Vitals, indexación, schema), contenido, autoridad, AI Search y benchmark vs. los 3 competidores que sí están posicionando.',
    out: 'Plan priorizado',
  },
  {
    n: '02', t: 'Estrategia + keywords',
    d: 'Definimos objetivo (leads / ventas / marca), mapa de búsqueda por intención (TOFU/MOFU/BOFU) y KPI mensuales acordados con gerencia.',
    out: 'Roadmap 12 meses',
  },
  {
    n: '03', t: 'Quick wins técnicos',
    d: 'Resolvemos lo que bloquea el ranking: velocidad, índice, redirects, canonical, schema y metadatos. Pegan rápido y son la base de todo lo demás.',
    out: 'PageSpeed 90+',
  },
  {
    n: '04', t: 'Contenidos + GEO/AEO',
    d: 'Calendario editorial, briefs y producción. Optimizamos para Google y para IA (FAQs, claridad semántica, FAQPage Schema, llms.txt).',
    out: 'Cadencia mensual',
  },
  {
    n: '05', t: 'Pauta + landing pages',
    d: 'Si conviene: Google Ads, Meta o LinkedIn con landing dedicada, tracking server-side y atribución. Si no conviene aún, no la activamos.',
    out: 'Campañas vivas',
  },
  {
    n: '06', t: 'Medición + mejora continua',
    d: 'Reporte mensual con tráfico, posiciones, citas de IA, leads y ROAS. Reunión de revisión y nuevo plan de prioridades para el mes siguiente.',
    out: 'KPI mensual',
  },
];

export const SM_STACK: SMStackGroup[] = [
  {
    g: 'Análisis y SEO',
    items: ['Google Search Console', 'Semrush', 'Ahrefs', 'Screaming Frog', 'Sitebulb', 'PageSpeed Insights'],
  },
  {
    g: 'IA Search · GEO/AEO',
    items: ['Profound', 'AthenaHQ', 'AI Overviews tracking', 'Perplexity Pages', 'ChatGPT Search', 'llms.txt'],
    badge: 'Nuevo',
  },
  {
    g: 'Plataformas de pauta',
    items: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'TikTok Ads', 'Google Merchant', 'Microsoft Ads'],
  },
  {
    g: 'Analítica y tracking',
    items: ['GA4', 'Google Tag Manager', 'GTM Server-Side', 'Meta CAPI', 'Hotjar', 'Microsoft Clarity'],
  },
  {
    g: 'CRO y testing',
    items: ['VWO', 'Convert.com', 'Hotjar Heatmaps', 'PostHog', 'Unbounce', 'Sesiones grabadas'],
  },
  {
    g: 'Contenido y CMS',
    items: ['WordPress', 'Astro', 'Webflow', 'Shopify', 'Notion (briefs)', 'Surfer SEO'],
  },
];

export const SM_COLOR_MAP: Record<string, SMColorEntry> = {
  lime:    { a: 'rgba(163,255,94,.16)',  b: 'rgba(122,255,155,.04)',  border: 'rgba(163,255,94,.32)',  accent: '#a3ff5e' },
  magenta: { a: 'rgba(255,95,177,.16)',  b: 'rgba(255,131,200,.04)',  border: 'rgba(255,95,177,.32)',  accent: '#ff5fb1' },
  amber:   { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)',   border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
  cyan:    { a: 'rgba(94,229,255,.16)',  b: 'rgba(74,180,247,.05)',   border: 'rgba(94,229,255,.28)',  accent: '#5ee5ff' },
};

export const SM_CASES: SMCase[] = [
  {
    client: 'Comercializadora Andes',
    industry: 'Distribución B2B · Santiago',
    type: 'SEO + Google Ads',
    summary: 'Reescribimos 18 fichas de servicio, resolvimos deuda técnica y activamos Google Ads para términos de alta intención. Tracking server-side conectado a SAP para atribuir leads a ventas reales.',
    metrics: [
      { v: '+418%', l: 'tráfico orgánico' },
      { v: '−42%', l: 'CPL en Ads' },
      { v: '#1–3', l: '12 keywords' },
    ],
    tags: ['SEO técnico', 'Google Ads', 'GA4 server'],
    color: 'lime',
    visual: 'serp',
  },
  {
    client: 'Clínica San Rafael',
    industry: 'Salud · 80k pacientes',
    type: 'SEO Local + Reputación',
    summary: 'Optimización de Google Business Profile, contenido por especialidad y campaña de reseñas. Posicionamiento en "[especialidad] cerca de mí" para 6 comunas de Santiago.',
    metrics: [
      { v: '3.4x', l: 'llamadas mapas' },
      { v: '4.8★', l: 'rating GBP' },
      { v: '+62%', l: 'agendas web' },
    ],
    tags: ['SEO Local', 'GBP', 'Reseñas'],
    color: 'magenta',
    visual: 'local',
  },
  {
    client: 'Estudio Norte Legal',
    industry: 'Legal · B2B',
    type: 'GEO/AEO + Contenido',
    summary: 'Estructuramos contenido para AI Overviews y ChatGPT Search. FAQPage Schema, claridad semántica y llms.txt. Hoy el estudio aparece citado en respuestas de IA en su nicho.',
    metrics: [
      { v: '14', l: 'citas en IA /mes' },
      { v: '+187%', l: 'tráfico de IA' },
      { v: '#1', l: 'AI Overview' },
    ],
    tags: ['GEO/AEO', 'Schema', 'Perplexity'],
    color: 'amber',
    visual: 'aio',
  },
  {
    client: 'Constructora Renval',
    industry: 'Construcción · 200+ emp.',
    type: 'Performance + Landing',
    summary: 'Landing pages dedicadas por servicio, Google Ads + Meta y tracking server-side. CRM conectado, atribución correcta y reportería mensual al directorio con ventas reales — no impresiones.',
    metrics: [
      { v: '−51%', l: 'CPL Meta' },
      { v: '+34%', l: 'tasa conversión' },
      { v: '6.2x', l: 'ROAS' },
    ],
    tags: ['Meta Ads', 'Unbounce', 'CAPI'],
    color: 'cyan',
    visual: 'cro',
  },
];

export const SM_SYNERGY: SMSynergyItem[] = [
  {
    t: 'Desarrollo Web y Ecommerce',
    d: 'Un sitio rápido y bien estructurado es el motor del SEO. Construimos webs que ya nacen optimizadas: Core Web Vitals 90+, Schema.org y arquitectura semántica.',
    icon: '◐',
    accent: '#7aa1ff',
    href: '/servicios/desarrollo-web',
  },
  {
    t: 'Inteligencia Artificial',
    d: 'IA acelera todo el ciclo: research, briefs, contenido, monitoreo de citas en AI Overviews y reportes ejecutivos automáticos. Nuestros agentes lo dejan corriendo solo.',
    icon: '✦',
    accent: '#5ee5ff',
    href: '/servicios/inteligencia-artificial',
  },
  {
    t: 'Ciberseguridad',
    d: 'Google penaliza sitios inseguros. HTTPS sólido, sin malware ni phishing, sin spam en formularios — son señales de confianza que también pesan en el ranking.',
    icon: '⛨',
    accent: '#ff9a7a',
    href: '/servicios/ciberseguridad',
  },
];

export const SM_OTHER: SMOtherService[] = [
  { t: 'Desarrollo Web y Ecommerce', d: 'Sitios · Ecommerce · Web Apps', icon: '◐', href: '/servicios/desarrollo-web' },
  { t: 'Soluciones Informáticas', d: 'M365 · Workspace · SAP B1 · Mesa de ayuda', icon: '◈', href: '/servicios/soluciones-ti' },
  { t: 'Ciberseguridad', d: 'Hardening · MFA · Monitoreo 24/7', icon: '⛨', href: '/servicios/ciberseguridad' },
  { t: 'Inteligencia Artificial', d: 'Chatbots · Agentes · Automatización', icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'Gestión de Bases de Datos', d: 'PostgreSQL · NoSQL · SAP HANA', icon: '◇', href: '/servicios/bases-de-datos' },
  { t: 'SAP Business One', d: 'Implementación · Soporte', icon: '◆', href: '/servicios/sap-business-one' },
];

export const SM_FAQS: SMFAQItem[] = [
  { q: '¿Cuánto demora en verse resultados?', a: 'Los primeros movimientos de ranking aparecen entre 1 y 3 meses tras los quick wins técnicos. El impacto sostenido en tráfico orgánico se ve entre 3 y 6 meses; en leads calificados, entre 6 y 12 meses dependiendo de la competencia. Si necesita resultados antes, activamos pauta paga en paralelo desde la semana 1.' },
  { q: '¿Qué es GEO/AEO y por qué importa ahora?', a: 'GEO (Generative Engine Optimization) y AEO (Answer Engine Optimization) son las prácticas para aparecer citado en respuestas de IA — AI Overviews de Google, ChatGPT Search, Perplexity y Gemini. Una porción creciente de búsquedas ya termina en una respuesta de IA, no en clics. Si su marca no aparece ahí, queda fuera de la decisión. Es la nueva primera plana de Google.' },
  { q: '¿Cuánto cuesta el servicio mensualmente?', a: 'En Chile, una estrategia SEO profesional para PYMES parte desde UF 20 mensuales para sitios pequeños con objetivos acotados, y va hasta UF 50–100 para proyectos de mayor complejidad técnica, producción de contenido intensiva o competencia alta. La pauta (Google Ads, Meta) se cobra aparte y se factura sobre la inversión real. Le damos un plan con rangos antes de firmar nada.' },
  { q: '¿Garantizan el primer puesto en Google?', a: 'No, y desconfíe de quien lo prometa. Google cambia su algoritmo cientos de veces al año y nadie puede garantizar posiciones específicas. Lo que sí garantizamos: metodología probada, ejecución mensual auditable, reportería transparente y compromiso con KPIs de negocio (leads, ventas) — no de vanidad (impresiones).' },
  { q: '¿SEO o Google Ads — qué conviene primero?', a: 'Depende del momento. Si el sitio necesita arreglos técnicos profundos, partimos por SEO; el resultado es duradero. Si necesita generar demanda esta semana, activamos Ads con landing dedicada. En el 80% de los casos lo correcto es hacer ambos: Ads acelera el corto plazo mientras el SEO construye el largo plazo y baja el costo por adquisición.' },
  { q: '¿Cómo miden el éxito real del trabajo?', a: 'Reportes mensuales con: posiciones de keywords objetivo, tráfico orgánico (sesiones, usuarios, conversiones), citas en AI Overviews y motores de IA, leads generados (con fuente), costo por lead, ventas atribuidas en CRM y ROAS si hay pauta activa. Una reunión mensual de revisión y nuevo plan para el siguiente período.' },
  { q: '¿Pueden integrar el tracking con mi CRM o ERP?', a: 'Sí. Implementamos GA4, GTM server-side, Meta CAPI e integraciones a HubSpot, Pipedrive, Salesforce, SAP B1 u otros, para que cada lead viaje con su fuente, campaña y término de búsqueda. Así el reporte mensual muestra ventas reales atribuidas — no solo formularios enviados.' },
  { q: '¿Funciona si soy una empresa muy local o de nicho?', a: 'Funciona especialmente bien. El SEO local (Google Business Profile, mapas, "cerca de mí") tiene menos competencia y conversiones más altas. Y para nichos B2B, una estrategia de contenido + GEO/AEO suele rendir más que pauta paga, porque la audiencia es chica pero muy específica.' },
];
