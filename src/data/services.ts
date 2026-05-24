export interface Service {
  n: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
  iconPath: string;
}

export const SERVICES: Service[] = [
  {
    n: '01',
    slug: 'desarrollo-web',
    title: 'Desarrollo Web y Ecommerce',
    description: 'Sitios corporativos autoadministrables y tiendas online optimizadas para SEO. Construidos con tecnologías modernas y pensados para convertir visitas en clientes.',
    tags: ['Astro', 'React', 'WordPress', 'WooCommerce'],
    iconPath: 'M3 4h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 4h18M7 12h4M7 15h6',
  },
  {
    n: '02',
    slug: 'soluciones-ti',
    title: 'Soluciones TI y Soporte',
    description: 'Implementación y administración de Google Workspace y Microsoft 365. Onboarding de equipos, configuración de correos corporativos y soporte continuo.',
    tags: ['Google Workspace', 'Microsoft 365', 'Onboarding', 'Soporte'],
    iconPath: 'M9 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M14 17l3 3 3-3M17 20V11',
  },
  {
    n: '03',
    slug: 'ciberseguridad',
    title: 'Ciberseguridad',
    description: 'Hardening de infraestructura, monitoreo activo, política de backups y respuesta a incidentes. Protege la operación y la información de su empresa.',
    tags: ['Hardening', 'Backups', 'Monitoreo', 'Incidentes'],
    iconPath: 'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zM9 12l2 2 4-4',
  },
  {
    n: '04',
    slug: 'inteligencia-artificial',
    title: 'Inteligencia Artificial',
    description: 'Asistentes conversacionales, agentes autónomos y automatización de procesos. Capacitamos al equipo para que la IA se integre al flujo de trabajo, no lo reemplace.',
    tags: ['Asistentes', 'Agentes', 'Automatización', 'Capacitación'],
    featured: true,
    iconPath: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83',
  },
  {
    n: '05',
    slug: 'seo-marketing',
    title: 'SEO y Marketing Digital',
    description: 'Posicionamiento orgánico, optimización técnica y campañas con métricas claras. Aparezca donde sus clientes lo están buscando hoy.',
    tags: ['Posicionamiento', 'Contenidos', 'Google Ads', 'Analítica'],
    iconPath: 'M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35',
  },
  {
    n: '06',
    slug: 'bases-de-datos',
    title: 'Gestión de Bases de Datos',
    description: 'Administración profesional de bases SQL, NoSQL y SAP HANA. Diseño, optimización de queries, replicación y resguardo de información crítica.',
    tags: ['SQL', 'NoSQL', 'SAP HANA', 'Optimización'],
    iconPath: 'M12 2C7 2 3 3.34 3 5s4 3 9 3 9-1.34 9-3-4-3-9-3zM3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6',
  },
  {
    n: '07',
    slug: 'sap-business-one',
    title: 'Consultoría SAP Business One',
    description: 'Implementación, parametrización y soporte de SAP Business One. Acompañamiento en migraciones y mejora continua del ERP de su empresa.',
    tags: ['Implementación', 'Migración', 'Soporte', 'Capacitación'],
    iconPath: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  },
];
