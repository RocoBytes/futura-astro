export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: '¿Cuánto demora un proyecto típico?',
    answer: 'Un sitio web autoadministrable suele estar listo entre 3 y 6 semanas. Una implementación de SAP Business One o un sistema a medida puede tomar de 8 a 16 semanas. En la propuesta entregamos un cronograma detallado con hitos por sprint.',
  },
  {
    question: '¿Trabajan con WordPress o todo es a medida?',
    answer: 'Trabajamos con ambos. WordPress es ideal para sitios de contenido o presupuestos acotados, mientras que para soluciones que requieren mayor rendimiento o integraciones complejas recomendamos Astro, React o un stack a medida.',
  },
  {
    question: '¿Qué tecnologías utilizan?',
    answer: 'Desarrollo web: Astro, React, Next.js, WordPress, WooCommerce. Bases de datos: SQL, NoSQL, SAP HANA. Infraestructura: AWS, Google Cloud, Microsoft 365, Google Workspace. ERP: SAP Business One. IA: OpenAI, Claude y modelos abiertos.',
  },
  {
    question: '¿Ofrecen soporte después del lanzamiento?',
    answer: 'Sí. Cada proyecto incluye un período de soporte y posteriormente se puede contratar un plan mensual de manutención con monitoreo, actualizaciones, respaldos y horas dedicadas a mejoras.',
  },
  {
    question: '¿Cómo se factura el servicio?',
    answer: 'Por hitos del proyecto (comúnmente 30% al inicio, 40% en el desarrollo y 30% al finalizar) o por sprints quincenales en proyectos extensos. Sin cobros sorpresa: lo que está en la propuesta es lo que se factura.',
  },
  {
    question: '¿Trabajan con clientes fuera de Santiago?',
    answer: 'Sí. Atendemos a empresas de todo Chile y también trabajamos con clientes en otros países de Latinoamérica de manera remota, manteniendo reuniones periódicas y comunicación directa con el equipo.',
  },
];
