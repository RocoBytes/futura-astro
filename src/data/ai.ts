// Data for /servicios/inteligencia-artificial

export interface AIWhyItem {
  n: string;
  t: string;
  d: string;
}

export interface AIPillar {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  iconSvg: string;
}

export interface AIUseCase {
  cat: string;
  icon: string;
  t: string;
  d: string;
  items: string[];
}

export interface AIProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface AIStackGroup {
  g: string;
  items: string[];
  badge?: string;
}

export interface AICaseMetric {
  v: string;
  l: string;
}

export interface AICase {
  client: string;
  industry: string;
  type: string;
  summary: string;
  metrics: AICaseMetric[];
  tags: string[];
  color: 'cyan' | 'purple' | 'green' | 'amber';
  visual: 'sales' | 'chat' | 'docs' | 'flow';
}

export interface AIColorEntry {
  a: string;
  b: string;
  border: string;
  accent: string;
}

export interface AIOtherService {
  t: string;
  d: string;
  icon: string;
  href: string;
}

export interface AIFAQItem {
  q: string;
  a: string;
}

export const AI_WHY: AIWhyItem[] = [
  {
    n: '01',
    t: 'Automatizá lo repetitivo',
    d: 'Clasificación de correos, extracción de datos de documentos, reportes automáticos. IA que hace lo predecible para que su equipo se enfoque en lo que importa.',
  },
  {
    n: '02',
    t: 'Integrado con lo que ya usás',
    d: 'No necesita cambiar su stack. Conectamos la IA con SAP B1, M365, Google Workspace, su CRM y WhatsApp Business. Semanas, no meses de integración.',
  },
  {
    n: '03',
    t: 'ROI visible desde el primer mes',
    d: 'Cada implementación incluye dashboard de observabilidad: conversaciones, errores, tiempo ahorrado. Números reales, no promesas de eficiencia.',
  },
];

export const AI_PILLARS: AIPillar[] = [
  {
    tag: 'Atención',
    t: 'Chatbots',
    d: 'Asistentes conversacionales entrenados con sus datos reales: preguntas frecuentes, catálogos, políticas internas. Atienden en WhatsApp, web y Teams.',
    feats: [
      'Atención 24/7 sin operador',
      'Escalamiento inteligente a humano',
      'WhatsApp · Web · Teams',
      'Soporte en español natural',
    ],
    time: 'Piloto en 2–3 sem.',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    tag: 'Workflow',
    t: 'Automatizaciones',
    d: 'Flujos que leen documentos, rellenan formularios, envían alertas y mueven datos entre sistemas sin intervención humana. Funciona mientras su equipo duerme.',
    feats: [
      'Clasificación y extracción de datos',
      'Integración con APIs existentes',
      'Make · n8n · Power Automate',
      'Disparadores en tiempo real',
    ],
    time: 'Primera automatización: 1 sem.',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  },
  {
    tag: 'Agentes',
    t: 'Copilot operativo',
    d: 'Agentes IA que consultan sus sistemas, generan borradores, responden preguntas internas y resumen reuniones directamente en M365 o Workspace.',
    feats: [
      'Acceso a datos de la empresa en tiempo real',
      'Redacción y resumen automático',
      'Integrado con Teams · Slack · Gmail',
      'Permisos por rol de usuario',
    ],
    time: 'Implementación: 3–5 sem.',
    featured: true,
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  },
  {
    tag: 'Integraciones',
    t: 'IA donde ya trabaja',
    d: 'Extendemos con IA los sistemas que su empresa ya usa: SAP B1, CRM, herramientas de documentos. Sin migrar ni reemplazar nada de su infraestructura actual.',
    feats: [
      'SAP Business One nativo',
      'Google Workspace · M365',
      'CRM y sistemas propios vía API',
      'API-first, sin vendor lock-in',
    ],
    time: 'Tiempo varía por sistema',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  },
];

export const AI_USE_CASES: AIUseCase[] = [
  {
    cat: 'Atención al cliente',
    icon: '💬',
    t: 'Chatbot de atención 24/7',
    d: 'Responde preguntas frecuentes, gestiona solicitudes y escala a humano cuando detecta complejidad o frustración.',
    items: ['Integrado con WhatsApp y Web', 'Handoff inteligente al equipo', 'Reportes de satisfacción semanales'],
  },
  {
    cat: 'Ventas',
    icon: '📈',
    t: 'Copilot de ventas',
    d: 'Genera propuestas, resume reuniones con clientes y extrae datos de CRM para priorizar seguimiento de oportunidades.',
    items: ['Resumen de reuniones automático', 'Extracción de datos desde correos', 'Alertas de oportunidades en riesgo'],
  },
  {
    cat: 'Operaciones',
    icon: '⚙️',
    t: 'Automatización de procesos',
    d: 'Clasifica documentos, extrae datos, rellena formularios y genera reportes operacionales sin intervención humana.',
    items: ['OCR + extracción estructurada', 'Integración con ERP y sistemas', 'Alertas de anomalías en tiempo real'],
  },
  {
    cat: 'RR.HH.',
    icon: '👥',
    t: 'Asistente de RRHH',
    d: 'Responde consultas internas sobre beneficios, políticas y procedimientos de onboarding directamente en Teams o Slack.',
    items: ['Base de conocimiento actualizable', 'Consultas en Teams o Slack', 'Escala a RRHH cuando lo necesita'],
  },
  {
    cat: 'Marketing',
    icon: '🎯',
    t: 'Generación de contenido',
    d: 'Adapta textos para diferentes canales, genera variaciones de campañas y resume reportes de métricas semanalmente.',
    items: ['Copy multicanal desde un brief', 'Adaptación de tono por audiencia', 'Resumen de analytics automático'],
  },
  {
    cat: 'Soporte interno',
    icon: '🔧',
    t: 'Help desk inteligente',
    d: 'Primer nivel de soporte técnico que resuelve problemas comunes antes de escalar al equipo TI, reduciendo carga operativa.',
    items: ['Diagnóstico guiado paso a paso', 'Base de soluciones actualizable', 'Integración con sistema de tickets'],
  },
];

export const AI_PROCESS: AIProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico de procesos',
    d: 'Mapeamos lo que su equipo hace a mano: clasificaciones, búsquedas, formularios, reportes. Cuantificamos el tiempo real que consume cada tarea.',
    out: 'Mapa de oportunidades IA',
  },
  {
    n: '02',
    t: 'Selección de piloto',
    d: 'Elegimos el caso de uso con mayor impacto y menor fricción de integración. El objetivo es tener algo en producción en menos de 6 semanas.',
    out: 'Caso de uso priorizado',
  },
  {
    n: '03',
    t: 'Diseño de solución',
    d: 'Definimos stack técnico, flujos de datos, límites del modelo y puntos de escalamiento humano. Sin promesas que el modelo no puede cumplir.',
    out: 'Arquitectura validada',
  },
  {
    n: '04',
    t: 'Integración técnica',
    d: 'Conectamos con sus sistemas reales vía API: SAP, M365, Drive, CRM, WhatsApp. Configuramos RAG con sus documentos y datos históricos.',
    out: 'Conectado en producción',
  },
  {
    n: '05',
    t: 'Ajuste y entrenamiento',
    d: 'Fine-tuning con datos reales, evaluación de respuestas, corrección de sesgos y calibración de umbrales de confianza del modelo.',
    out: 'Modelo afinado y evaluado',
  },
  {
    n: '06',
    t: 'Monitoreo continuo',
    d: 'Dashboard de observabilidad con conversaciones, errores, latencia y tiempo ahorrado. Revisión mensual para mejora continua y expansión.',
    out: 'KPIs medibles cada mes',
  },
];

export const AI_STACK: AIStackGroup[] = [
  {
    g: 'LLM Models',
    items: ['GPT-4o', 'Claude 3.5 Sonnet', 'Gemini 1.5', 'Llama 3', 'Mistral'],
    badge: 'Multi-modelo',
  },
  {
    g: 'Chatbots y conversacional',
    items: ['Voiceflow', 'Botpress', 'WhatsApp Business API', 'Telegram Bot API', 'Web widget'],
  },
  {
    g: 'Automatización',
    items: ['n8n', 'Make (Integromat)', 'Zapier', 'Power Automate', 'Python scripts'],
  },
  {
    g: 'RAG y vector stores',
    items: ['Pinecone', 'Weaviate', 'Qdrant', 'pgvector', 'LangChain', 'LlamaIndex'],
  },
  {
    g: 'Integraciones',
    items: ['SAP Business One', 'Microsoft 365', 'Google Workspace', 'HubSpot', 'WhatsApp'],
  },
  {
    g: 'Observabilidad',
    items: ['LangSmith', 'Langfuse', 'Grafana', 'Custom dashboards'],
  },
];

export const AI_COLOR_MAP: Record<string, AIColorEntry> = {
  cyan:   { a: 'rgba(94,229,255,.18)',  b: 'rgba(94,229,255,.04)',  border: 'rgba(94,229,255,.3)',  accent: '#5ee5ff' },
  purple: { a: 'rgba(198,154,255,.18)', b: 'rgba(198,154,255,.04)', border: 'rgba(198,154,255,.3)', accent: '#c69aff' },
  green:  { a: 'rgba(122,255,155,.12)', b: 'rgba(122,255,155,.03)', border: 'rgba(122,255,155,.25)', accent: '#7aff9b' },
  amber:  { a: 'rgba(255,217,122,.12)', b: 'rgba(255,217,122,.03)', border: 'rgba(255,217,122,.25)', accent: '#ffd97a' },
};

export const AI_CASES: AICase[] = [
  {
    client: 'Comercializadora Andes',
    industry: 'Retail / Distribución',
    type: 'Copilot de ventas',
    summary: 'Implementamos un copilot que consulta historial de compras en SAP B1 y genera seguimientos automáticos vía WhatsApp. El equipo redujo el tiempo de respuesta a clientes de 4 horas a 12 minutos.',
    metrics: [
      { v: '96%', l: 'Reducción tiempo resp.' },
      { v: '1.8K', l: 'Msgs/mes automatizados' },
      { v: '+31%', l: 'Conversión seguimiento' },
    ],
    tags: ['SAP B1', 'WhatsApp API', 'GPT-4o', 'n8n'],
    color: 'cyan',
    visual: 'sales',
  },
  {
    client: 'Clínica San Rafael',
    industry: 'Salud',
    type: 'Chatbot de atención',
    summary: 'Chatbot de atención en web y WhatsApp que gestiona agendamiento, consultas de resultados y preguntas frecuentes. Corre on-premise para cumplir con requisitos de datos sensibles de salud.',
    metrics: [
      { v: '68%', l: 'Consultas sin operador' },
      { v: '24/7', l: 'Disponibilidad' },
      { v: '-42%', l: 'Carga call center' },
    ],
    tags: ['On-premise', 'Mistral', 'Botpress', 'WhatsApp'],
    color: 'purple',
    visual: 'chat',
  },
  {
    client: 'Estudio Norte Legal',
    industry: 'Servicios legales',
    type: 'IA documental',
    summary: 'Sistema RAG entrenado con contratos, fallos y jurisprudencia del estudio. Permite buscar precedentes, resumir documentos de 100+ páginas y generar borradores de respuesta en segundos.',
    metrics: [
      { v: '80%', l: 'Reducción tiempo revisión' },
      { v: '500+', l: 'Docs en base RAG' },
      { v: '4h→8min', l: 'Búsqueda precedentes' },
    ],
    tags: ['RAG', 'Claude', 'Qdrant', 'LangChain'],
    color: 'amber',
    visual: 'docs',
  },
  {
    client: 'Constructora Renval',
    industry: 'Construcción',
    type: 'Automatización de flujos',
    summary: 'Automatización de informes de avance de obra, clasificación de órdenes de compra y alertas de desviación presupuestaria. Integrado con su ERP y el sistema de proyectos interno.',
    metrics: [
      { v: '22h', l: 'Ahorradas por semana' },
      { v: '100%', l: 'Informes automáticos' },
      { v: '-15%', l: 'Desviación presupuesto' },
    ],
    tags: ['n8n', 'Make', 'GPT-4o', 'Power Automate'],
    color: 'green',
    visual: 'flow',
  },
];

export const AI_OTHER_SERVICES: AIOtherService[] = [
  { t: 'Desarrollo Web',    d: 'Sitios, apps y e-commerce que convierten.',         icon: '🌐', href: '/servicios/desarrollo-web' },
  { t: 'Ciberseguridad',    d: 'Auditorías, monitoreo y respuesta a incidentes.',    icon: '🛡️', href: '/servicios/ciberseguridad' },
  { t: 'Soluciones TI',     d: 'Outsourcing, M365, Google Workspace y SAP.',         icon: '🖥️', href: '/servicios/soluciones-ti' },
  { t: 'SEO & Marketing',   d: 'Posicionamiento, paid media y analítica.',            icon: '📊', href: '/servicios/seo-marketing' },
  { t: 'Bases de Datos',    d: 'Diseño, migración y optimización de datos.',          icon: '🗄️', href: '/servicios/bases-de-datos' },
  { t: 'SAP Business One',  d: 'Implementación, soporte y personalización.',          icon: '💼', href: '/servicios/sap-business-one' },
];

export const AI_FAQS: AIFAQItem[] = [
  {
    q: '¿En cuánto tiempo pueden tener un piloto funcionando?',
    a: 'Entre 2 y 6 semanas dependiendo de la complejidad. Empezamos con el caso de uso que mayor impacto tiene con menor fricción de integración. El objetivo del piloto es demostrar ROI rápido antes de escalar la solución.',
  },
  {
    q: '¿Mis datos empresariales quedan en OpenAI o en la nube de terceros?',
    a: 'No necesariamente. Trabajamos con acuerdos de procesamiento de datos (DPA) con los proveedores y configuramos los modelos para no usar sus datos en entrenamiento. Para sectores sensibles como salud o legal, ofrecemos despliegue on-premise con modelos abiertos.',
  },
  {
    q: '¿Qué pasa cuando la IA se equivoca o no sabe la respuesta?',
    a: 'Lo anticipamos en el diseño. Definimos umbrales de confianza y flujos de escalamiento: cuando el modelo no está seguro, deriva a un humano en vez de inventar una respuesta. También configuramos alertas para detectar patrones de error y corregir rápido.',
  },
  {
    q: '¿Necesito cambiar los sistemas que uso hoy?',
    a: 'No. Nos integramos vía API con lo que ya tienen: SAP B1, M365, Google Workspace, CRM, WhatsApp Business. La IA se conecta como una capa encima de su infraestructura actual. No hay migración ni reemplazo de sistemas.',
  },
  {
    q: '¿Cuánto cuesta implementar IA en mi empresa?',
    a: 'Los proyectos piloto parten desde UF 15, dependiendo de la complejidad de integración y el volumen de datos. El retorno habitualmente se recupera en 3 a 6 meses. Hacemos un diagnóstico gratuito antes de presupuestar para asegurar que el ROI tiene sentido.',
  },
  {
    q: '¿Pueden implementar on-premise si tenemos datos sensibles?',
    a: 'Sí. Para sectores como salud, legal o finanzas, ofrecemos despliegue local con modelos abiertos como Llama 3 o Mistral. Los datos no salen de su infraestructura. Es más complejo y costoso, pero completamente viable.',
  },
  {
    q: '¿Cómo saben que la IA está funcionando bien después de implementarla?',
    a: 'Configuramos un dashboard de observabilidad con LangSmith o Langfuse: métricas de conversación, tasa de escalamiento, latencia, errores y tiempo ahorrado. Cada mes revisamos los números y ajustamos el modelo si algo no está funcionando como se esperaba.',
  },
  {
    q: '¿Mi equipo necesita formación técnica para usarlo?',
    a: 'No. El sistema se entrega listo para usar desde las interfaces que su equipo ya conoce: WhatsApp, Teams, Slack o una web. Solo necesitan saber usar un chat. Igual hacemos una sesión de onboarding para que entiendan qué puede y qué no puede hacer la IA.',
  },
];
