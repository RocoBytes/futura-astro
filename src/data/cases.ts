export interface KPI {
  value: string;
  label: string;
}

export interface Case {
  name: string;
  category: string;
  description: string;
  kpis: KPI[];
  variant: 'a' | 'b' | 'c';
}

export const CASES: Case[] = [
  {
    name: 'Sitio corporativo · Distribuidora',
    category: 'Desarrollo Web · 2025',
    description: 'Migración desde WordPress a un stack moderno con CMS autoadministrable. Mejoró el tiempo de carga, la indexación y el flujo de consultas comerciales.',
    kpis: [
      { value: '−2.8s', label: 'Tiempo de carga' },
      { value: '+140%', label: 'Consultas web' },
      { value: '0.9s', label: 'LCP móvil' },
    ],
    variant: 'a',
  },
  {
    name: 'Plataforma de agenda · Salud',
    category: 'Sistema a medida · 2024',
    description: 'Sistema de agenda online integrado con WhatsApp Business y correo corporativo. Reemplazó tres herramientas distintas y centralizó la atención de pacientes.',
    kpis: [
      { value: '−60%', label: 'Tiempo en agenda' },
      { value: '×3', label: 'Capacidad atención' },
      { value: '99.9%', label: 'Disponibilidad' },
    ],
    variant: 'b',
  },
  {
    name: 'Asistente IA · Estudio legal',
    category: 'Inteligencia Artificial · 2025',
    description: 'Asistente conversacional con búsqueda sobre documentación interna. Acelera la investigación de antecedentes y la redacción de respuestas con citas verificables.',
    kpis: [
      { value: '×15', label: 'Más rápido' },
      { value: '200k+', label: 'Documentos' },
      { value: '100%', label: 'Trazabilidad' },
    ],
    variant: 'c',
  },
];
