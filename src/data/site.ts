import { apkDownloads } from './downloads';

const baseNav = [
  { label: 'Asesorías', href: '#asesorias' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'GitHub', href: '#github' },
  ...(apkDownloads.length > 0 ? [{ label: 'Descargas', href: '#descargas' }] : []),
  { label: 'Contacto', href: '#contacto' },
];

export const siteConfig = {
  brand: 'Emmanuel Santiz',
  role: 'Arquitecto de Software',
  domain: 'softsg.cloud',
  url: 'https://softsg.cloud',
  title: 'Emmanuel Santiz — Arquitecto de Software | softsg.cloud',
  description:
    'Diseño y rescato sistemas que tienen que funcionar en producción. Asesorías de arquitectura de software, integraciones de pago CoDi, nube, DevOps e IA aplicada.',
  email: 'hola@softsg.cloud',
  bookingUrl: 'https://agenda.softsg.cloud/esantiz/llamada-diagnostico',
  bookingSchedule: 'Lun–vie, 18:00–20:00 (hora CDMX)',
  availability: 'Tomo un número limitado de asesorías al mes. Respondo en 1 día hábil.',
  location: 'Monterrey, México · Asesorías remotas',
  education: 'Ingeniero en Sistemas Computacionales · Universidad de los Altos de Chiapas (2008–2013)',
  experienceYears: '14+',
  social: {
    github: 'https://github.com/EmmanuelSantiz',
    linkedin: 'https://www.linkedin.com/in/emmanuel-santiz-82bb178a/',
    instagram: 'https://www.instagram.com/emmanuel.santiz.07',
    facebook: 'https://www.facebook.com/EmmanuelPajaro07',
    whatsapp: 'https://wa.me/529671032677',
    whatsappDisplay: '+52 967 103 2677',
  },
  nav: baseNav,
} as const;
