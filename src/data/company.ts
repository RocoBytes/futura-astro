export const COMPANY = {
  name: 'Futura SpA',
  tagline: 'Tecnología que entiende el negocio chileno',
  address: 'Antonio Bellet 193, Oficina 1210',
  city: 'Providencia, Santiago',
  country: 'Chile',
  email: 'contacto@futura.cl',
  phone: '+56 9 6418 9977',
  whatsapp: '56964189977',
  whatsappMessage: 'Hola Futura, me gustaría conocer más sobre sus servicios.',
  get whatsappHref() {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
} as const;
