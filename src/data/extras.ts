export interface StackGroup {
  area: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    area: 'Backend',
    items: ['Go', 'Python', 'TypeScript', 'APIs REST', 'Webhooks'],
  },
  {
    area: 'Datos',
    items: ['SQL legado', 'PostgreSQL', 'Neo4j (grafos)', 'Conciliación'],
  },
  {
    area: 'Pagos y cobro',
    items: ['CoDi', 'QR dinámico', 'Idempotencia', 'Pasarelas de pago'],
  },
  {
    area: 'Nube y DevOps',
    items: ['GCP', 'AWS', 'Azure', 'Docker', 'CI/CD', 'Linux / VPS'],
  },
  {
    area: 'IA aplicada',
    items: ['Servidores MCP', 'LLMs', 'Permisos y auditoría'],
  },
  {
    area: 'Frontend',
    items: ['Astro', 'Next.js', 'Tailwind CSS', 'HTML/CSS accesible'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: '¿Qué pasa en la llamada de diagnóstico de 15 minutos?',
    answer:
      'Platicamos directo sobre el problema técnico, el contexto de tu equipo y tus prioridades. Si puedo ayudarte, te digo qué enfoque tiene sentido; si no soy la mejor opción, te lo digo igual de claro.',
  },
  {
    question: '¿Por qué no hay precios publicados en la página?',
    answer:
      'Porque revisar un monolito en producción no tiene el mismo alcance que diseñar un MVP o validar una integración de cobro. El precio se define por caso y por escrito después de la llamada.',
  },
  {
    question: '¿Trabajas con mi equipo interno o entregas un documento aparte?',
    answer:
      'Depende de lo que necesites. Puedo entregar una auditoría priorizada y documento de arquitectura, o acompañar a tu equipo técnico durante las sesiones de diseño y seguimiento de la implementación.',
  },
  {
    question: '¿Qué necesito tener listo antes de escribirte?',
    answer:
      'Con una descripción corta de qué estás construyendo o qué te está frenando basta. No hace falta tener diagramas formales ni especificaciones terminadas para agendar.',
  },
  {
    question: '¿Atiendes proyectos fuera de Monterrey?',
    answer:
      'Sí. Las asesorías se realizan de forma remota para equipos y negocios en México y Latinoamérica, con comunicación directa en español.',
  },
];

export interface ContactTopic {
  id: string;
  label: string;
  message: string;
}

export const contactTopics: ContactTopic[] = [
  {
    id: 'revision',
    label: 'Revisar sistema actual',
    message:
      'Hola Emmanuel, me interesa agendar una llamada de diagnóstico para revisar la arquitectura de un sistema que ya tenemos en operación.',
  },
  {
    id: 'mvp',
    label: 'Diseñar un MVP',
    message:
      'Hola Emmanuel, me interesa agendar una llamada de diagnóstico para diseñar la arquitectura de un nuevo producto o MVP.',
  },
  {
    id: 'pagos',
    label: 'Pagos / CoDi',
    message:
      'Hola Emmanuel, me interesa platicar sobre una integración de pagos/cobro (CoDi, QR o webhooks).',
  },
  {
    id: 'ia',
    label: 'IA / MCP',
    message:
      'Hola Emmanuel, me interesa evaluar una integración con IA o un servidor MCP con control de permisos y auditoría.',
  },
  {
    id: 'devops',
    label: 'DevOps / Nube',
    message:
      'Hola Emmanuel, necesito ayuda con contenedores, CI/CD o despliegue y costos en nube/VPS.',
  },
];
