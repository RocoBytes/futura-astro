// Data for /servicios/sap-business-one
// Accent: sapphire #5cb8ff + coral #ff8a5b

export interface SAPWhyItem {
  n: string;
  t: string;
  d: string;
}

export interface SAPArea {
  tag: string;
  t: string;
  d: string;
  feats: string[];
  time: string;
  featured?: boolean;
  iconSVG: string;
}

export interface SAPProcessStep {
  n: string;
  t: string;
  d: string;
  out: string;
}

export interface SAPToolGroup {
  g: string;
  items: string[];
  badge?: string;
}

export interface SAPCaseMetric {
  v: string;
  l: string;
}

export interface SAPCase {
  client: string;
  industry: string;
  type: string;
  summary: string;
  metrics: SAPCaseMetric[];
  tags: string[];
  color: 'sapphire' | 'coral' | 'mint' | 'amber';
  visual: 'crystal' | 'dtw' | 'alerts' | 'integration';
}

export interface SAPColorEntry {
  a: string;
  b: string;
  border: string;
  accent: string;
}

export interface SAPOtherService {
  t: string;
  d: string;
  icon: string;
  href: string;
}

export interface SAPFAQItem {
  q: string;
  a: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

export const SAP_WHY: SAPWhyItem[] = [
  {
    n: '/01',
    t: 'Su ERP debe servir a su operación',
    d: 'SAP B1 es estándar — pero ningún negocio es estándar. Adaptamos formularios, validaciones y reportes a cómo realmente trabaja su equipo, sin tocar el core del sistema.',
  },
  {
    n: '/02',
    t: 'Menos planillas, más SAP',
    d: 'Cada Excel paralelo es información que se pierde. Llevamos los procesos críticos dentro de SAP con datos maestros vivos, validaciones y trazabilidad real.',
  },
  {
    n: '/03',
    t: 'Reportes que sí responden',
    d: 'Sin esperar al cierre de mes. Diseñamos consultas SQL / HANA y reportes Crystal con la información exacta que gerencia, contabilidad y operación necesitan.',
  },
  {
    n: '/04',
    t: 'Automatización donde se nota',
    d: 'Cargas masivas con DTW, alertas tempranas, aprobaciones por monto, integraciones con e-commerce, bancos y facturadores — cada pieza ahorra horas y errores.',
  },
];

export const SAP_AREAS: SAPArea[] = [
  {
    tag: 'Funcional',
    t: 'Consultoría por módulo',
    d: 'Ventas, Compras, Inventario, Producción, Servicio, Finanzas y Banca. Revisamos parametrizaciones, flujos de aprobación, plantillas y ayudamos a su equipo a usar bien cada módulo.',
    feats: ['Ventas · Compras · Inventario', 'Producción · Servicio · CRM', 'Finanzas · Banca · CxC / CxP'],
    time: 'Bolsa de horas',
    iconSVG: '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16M15 4v16" />',
  },
  {
    tag: 'Técnico',
    t: 'Reportes, layouts y queries',
    d: 'Consultas SQL Server y SAP HANA, reportes Crystal, layouts de facturas, OC, guías y cotizaciones. Lo que el sistema no muestra por defecto, se lo entregamos limpio.',
    feats: ['Consultas SQL · HANA SQLScript', 'Crystal Reports · 32/64 bits', 'Print Layout Designer (PLD)'],
    time: 'Proyecto o continuo',
    featured: true,
    iconSVG: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" />',
  },
  {
    tag: 'Datos',
    t: 'Cargas masivas con DTW',
    d: 'Importación y actualización masiva de socios de negocio, artículos, listas de precios, asientos contables y documentos. Plantillas listas y validaciones previas a producción.',
    feats: ['DTW · oItems · oBusinessPartners', 'Listas de precios · Stock inicial', 'Datos maestros · UDF · UDT'],
    time: 'Proyecto puntual',
    iconSVG: '<path d="M3 6l9 4 9-4-9-4z" /><path d="M3 12l9 4 9-4M3 18l9 4 9-4" />',
  },
  {
    tag: 'Automatización',
    t: 'Alertas e integraciones',
    d: 'Alertas internas, aprobaciones por monto, formatted searches, validaciones SBO_SP_TransactionNotification e integraciones con e-commerce, bancos, facturadores y APIs externas.',
    feats: ['Alertas · aprobaciones · FMS', 'Service Layer · B1 SDK · B1iF', 'Integración e-commerce · facturadores'],
    time: 'Proyecto o continuo',
    iconSVG: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6" /><circle cx="12" cy="12" r="4" />',
  },
];

export const SAP_PROCESS: SAPProcessStep[] = [
  {
    n: '01',
    t: 'Diagnóstico',
    d: 'Una sesión inicial gratis. Revisamos módulos en uso, parametrizaciones críticas, reportes existentes, planillas paralelas y los dolores que más se repiten.',
    out: 'Informe + prioridades',
  },
  {
    n: '02',
    t: 'Hoja de ruta',
    d: 'Plan de trabajo priorizado: quick wins primero, mejoras estructurales después. Definimos horas estimadas, hitos y qué decisión es del cliente y cuál nuestra.',
    out: 'Plan + presupuesto',
  },
  {
    n: '03',
    t: 'Quick wins',
    d: 'Layouts arreglados, queries de gerencia, alertas críticas, validaciones que evitan errores típicos. Resultados en las primeras semanas — no después de meses.',
    out: 'Mejoras visibles',
  },
  {
    n: '04',
    t: 'Cargas y migraciones',
    d: 'Plantillas DTW con datos limpios, validaciones previas y carga en ambiente de pruebas antes de productivo. Sin sorpresas el día del go-live.',
    out: 'Datos en orden',
  },
  {
    n: '05',
    t: 'Automatizaciones',
    d: 'Alertas que avisan antes que el problema, aprobaciones por monto, formatted searches y, cuando aplica, integraciones con e-commerce, bancos o facturadores.',
    out: 'Procesos sin manual',
  },
  {
    n: '06',
    t: 'Mentoría y soporte',
    d: 'Acompañamos al equipo usuario y a TI con sesiones de mentoría, documentación interna y soporte funcional / técnico continuo. Aprenden a pescar, no solo a pedirnos pescado.',
    out: 'Equipo autónomo',
  },
];

export const SAP_TOOLS: SAPToolGroup[] = [
  {
    g: 'SAP Business One',
    items: ['B1 10.0 · 9.3', 'SBO_SP_TransactionNotification', 'UDF · UDT · UDO', 'Approval Procedures', 'Formatted Searches', 'Print Layout Designer'],
  },
  {
    g: 'Bases de datos B1',
    items: ['SQL Server 2019 / 2022', 'SAP HANA · SQLScript', 'Calculation Views', 'Stored procedures', 'Vistas y triggers', 'Cubos B1 Analytics'],
    badge: 'SQL · HANA',
  },
  {
    g: 'Crystal Reports & PLD',
    items: ['Crystal Reports 32/64 bits', 'Subreports · fórmulas', 'Layouts factura / OC / guía', 'Cotizaciones · cartola CxC', 'PLD nativo', 'Exportación PDF / Excel'],
  },
  {
    g: 'Cargas y migración',
    items: ['Data Transfer Workbench', 'Plantillas oItems · oBP', 'oInvoices · oJournalEntries', 'Stock inicial · listas precios', 'Datos maestros + UDF', 'Validación pre-producción'],
  },
  {
    g: 'Integración y SDK',
    items: ['Service Layer (REST)', 'B1if · B1 SDK · DI API', 'B1 Workflow', 'Boyum AddOns', 'API e-commerce / facturador', 'Webhooks · n8n / Make'],
    badge: 'Más pedido',
  },
  {
    g: 'Herramientas técnicas',
    items: ['SQL Server Management Studio', 'HANA Studio · HDBSQL', 'DBeaver · Azure Data Studio', 'Postman · Insomnia', 'Notepad++ · VS Code', 'Excel + Power Query'],
  },
];

export const SAP_COLOR_MAP: Record<string, SAPColorEntry> = {
  sapphire: { a: 'rgba(92,184,255,.18)',  b: 'rgba(40,120,200,.06)',  border: 'rgba(92,184,255,.3)',   accent: '#5cb8ff' },
  coral:    { a: 'rgba(255,138,91,.18)',  b: 'rgba(220,100,60,.06)',  border: 'rgba(255,138,91,.3)',   accent: '#ff8a5b' },
  mint:     { a: 'rgba(122,255,155,.16)', b: 'rgba(64,200,120,.05)',  border: 'rgba(122,255,155,.28)', accent: '#7aff9b' },
  amber:    { a: 'rgba(255,217,122,.16)', b: 'rgba(255,160,40,.05)',  border: 'rgba(255,217,122,.28)', accent: '#ffd97a' },
};

export const SAP_CASES: SAPCase[] = [
  {
    client: 'Distribuidora Alameda',
    industry: 'Distribución · 38 usuarios B1',
    type: 'Crystal + SQL',
    summary: 'Layout de factura electrónica con sub-reportes de detalle por bodega y query de cartola CxC para gerencia. Reportes que tardaban días en Excel salen en 1 clic.',
    metrics: [
      { v: '7', l: 'layouts Crystal' },
      { v: '12', l: 'queries SQL' },
      { v: '+9 h', l: 'recuperadas/sem' },
    ],
    tags: ['Crystal Reports', 'SQL Server', 'Layouts'],
    color: 'sapphire',
    visual: 'crystal',
  },
  {
    client: 'Comercial Lomas',
    industry: 'Retail · 4 sucursales',
    type: 'DTW · Datos maestros',
    summary: 'Carga masiva de 12.400 artículos nuevos, normalización de socios de negocio duplicados y actualización de listas de precios por canal. Cero tickets post go-live.',
    metrics: [
      { v: '12.4k', l: 'artículos' },
      { v: '−68%', l: 'duplicados BP' },
      { v: '0', l: 'reprocesos' },
    ],
    tags: ['DTW', 'Datos maestros', 'oItems'],
    color: 'coral',
    visual: 'dtw',
  },
  {
    client: 'Industrias Renval',
    industry: 'Manufactura · HANA',
    type: 'Alertas + aprobaciones',
    summary: 'Alertas internas para órdenes de compra sin recepción tras 7 días, aprobación de descuentos sobre 15% y validación de fecha de entrega vía TransactionNotification.',
    metrics: [
      { v: '23', l: 'alertas activas' },
      { v: '−42%', l: 'descuentos no autorizados' },
      { v: 'HANA', l: 'SQLScript' },
    ],
    tags: ['SAP HANA', 'Alertas', 'TN'],
    color: 'mint',
    visual: 'alerts',
  },
  {
    client: 'Tienda Pacífico',
    industry: 'E-commerce + tiendas',
    type: 'Integración Service Layer',
    summary: 'Sincronización en tiempo real entre WooCommerce y SAP B1: pedidos, stock, clientes y emisión de boleta electrónica desde SAP. Sin más planillas paralelas.',
    metrics: [
      { v: '8k', l: 'pedidos/mes' },
      { v: '< 30s', l: 'sync stock' },
      { v: 'API', l: 'Service Layer' },
    ],
    tags: ['Service Layer', 'WooCommerce', 'API'],
    color: 'amber',
    visual: 'integration',
  },
];

export const SAP_FAQS: SAPFAQItem[] = [
  {
    q: '¿Necesito tener implementado SAP B1 para contratarlos?',
    a: 'Sí, este servicio está pensado para empresas que ya operan con SAP Business One y necesitan soporte funcional, técnico o evolutivo. Si está evaluando implementar, también podemos asesorarlo en el RFP, alcance y selección del partner. Trabajamos tanto sobre SQL Server como sobre HANA.',
  },
  {
    q: '¿Trabajan con SQL Server y con SAP HANA?',
    a: 'Sí, ambas. Escribimos consultas SQL nativas para SQL Server y SQLScript / Calculation Views para HANA. Si está migrando de una a otra, también acompañamos el proceso: revisamos queries, layouts Crystal y stored procedures que necesiten adaptarse.',
  },
  {
    q: '¿Qué pasa si no tengo equipo TI interno?',
    a: 'Es justamente uno de los escenarios para los que estamos. Hacemos de partner externo: usted reporta la necesidad funcional, nosotros conversamos con quien corresponda en su empresa, traducimos al lenguaje técnico y entregamos la solución probada. También documentamos para que nada quede como caja negra.',
  },
  {
    q: '¿Pueden modificar el SBO_SP_TransactionNotification sin romper algo?',
    a: 'Sí. Trabajamos sobre el TN con backup previo, validaciones en ambiente de pruebas y bloques nombrados para que cualquier validación nueva sea fácil de identificar y revertir. Documentamos qué hace cada validación, qué error muestra al usuario y qué decisión de negocio responde.',
  },
  {
    q: '¿Pueden hacer cargas masivas seguras con DTW?',
    a: 'Sí. Nuestro proceso estándar es: plantilla rellenada por el cliente o por nosotros → validación de datos en Excel / Power Query → carga en ambiente de pruebas → revisión cruzada con un usuario clave → carga en productivo con respaldo previo de la base. Sin sorpresas.',
  },
  {
    q: '¿Qué tan rápido entregan los primeros resultados?',
    a: 'Los quick wins (un layout Crystal, una query crítica, una alerta interna) los entregamos en las primeras 1–2 semanas tras el diagnóstico. Los proyectos más grandes (integraciones, migraciones, datos maestros) se planifican por hitos con fechas de entrega comprometidas.',
  },
  {
    q: '¿Cómo se factura el servicio?',
    a: 'Hay dos modalidades: bolsa de horas mensual para soporte continuo (ideal para mantención + mejoras) o proyecto cerrado con hitos para entregables específicos (un set de layouts, una migración, una integración). Sin "horas escondidas": lo que está en el contrato es lo que se factura. Factura empresa disponible.',
  },
];

export const SAP_OTHER: SAPOtherService[] = [
  { t: 'Bases de Datos',             d: 'PostgreSQL · Oracle · SAP HANA · Mongo',  icon: '◈', href: '/servicios/bases-de-datos' },
  { t: 'Soluciones Informáticas',    d: 'Outsourcing TI · M365 · Mesa de ayuda',   icon: '◑', href: '/servicios/soluciones-ti' },
  { t: 'Desarrollo Web y Ecommerce', d: 'Sitios · Ecommerce · Web Apps',            icon: '◐', href: '/servicios/desarrollo-web' },
  { t: 'Ciberseguridad',             d: 'Hardening · MFA · Monitoreo 24/7',         icon: '⛨', href: '/servicios/ciberseguridad' },
  { t: 'Inteligencia Artificial',    d: 'Chatbots · Agentes · Automatización',      icon: '✦', href: '/servicios/inteligencia-artificial' },
  { t: 'SEO y Marketing Digital',    d: 'Posicionamiento · Ads · IA Search',         icon: '↗', href: '/servicios/seo-marketing' },
];
