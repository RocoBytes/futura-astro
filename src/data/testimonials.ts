export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  featured?: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'No buscamos a una agencia, buscábamos a un equipo que entendiera nuestro negocio. Futura lo hizo desde la primera reunión y lo ha demostrado en cada entrega.',
    name: 'María González',
    role: 'Gerenta General',
    company: 'Distribuidora Cordillera',
    rating: 5,
    featured: true,
  },
  {
    quote: 'Migramos toda la operación a la nube sin un día de detención. Trato profesional, plazos cumplidos y soporte que responde de verdad.',
    name: 'Felipe Rojas',
    role: 'Director TI',
    company: 'Servicios Médicos Norte',
    rating: 5,
  },
  {
    quote: 'La capacitación en IA cambió cómo trabaja nuestro equipo legal. Lo que antes tomaba horas, hoy se resuelve en minutos con criterio.',
    name: 'Constanza Pérez',
    role: 'Socia',
    company: 'Estudio Pérez & Asociados',
    rating: 5,
  },
  {
    quote: 'Soporte directo con quienes desarrollan el producto, sin intermediarios. Eso vale mucho cuando se necesita resolver algo rápido.',
    name: 'Diego Soto',
    role: 'Fundador',
    company: 'Tienda Andes',
    rating: 5,
  },
  {
    quote: 'Entregaron antes del plazo y dentro del presupuesto acordado. Pocas empresas del rubro pueden decir lo mismo en Chile.',
    name: 'Andrea Mella',
    role: 'Gerenta de Marketing',
    company: 'Constructora Renval',
    rating: 5,
  },
];
