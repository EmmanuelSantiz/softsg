export interface Service {
  title: string;
  problem: string;
  deliverable: string;
  audience: string;
}

export const services: Service[] = [
  {
    title: 'Revisión de arquitectura',
    problem: 'Sistemas lentos, frágiles o difíciles de cambiar donde cada despliegue genera riesgo.',
    deliverable:
      'Auditoría técnica con cuellos de botella, riesgos, deuda técnica y un plan priorizado por impacto y costo.',
    audience: 'Equipos y negocios con un sistema en operación que necesita estabilizarse o crecer.',
  },
  {
    title: 'De monolito a microservicios (cuando sí conviene)',
    problem: 'La tentación de reescribir todo desde cero o dividir demasiado pronto y complicar la operación.',
    deliverable:
      'Estrategia de migración incremental sin frenar el negocio; y criterio claro sobre cuándo no migrar.',
    audience: 'CTOs y líderes técnicos que evalúan separar módulos o escalar un monolito.',
  },
  {
    title: 'Diseño de producto / MVP',
    problem: 'Gastar meses y presupuesto en una arquitectura sobredimensionada antes de validar con clientes.',
    deliverable:
      'Arquitectura mínima viable, modelo de datos y plan de despliegue listo para salir a producción.',
    audience: 'Emprendedores y dueños de negocio que quieren validar una idea con usuarios reales.',
  },
  {
    title: 'Integraciones de pago y cobro',
    problem: 'Cobros sin conciliación, confirmaciones poco confiables o fricción para el cliente final.',
    deliverable:
      'Diseño de flujos de cobro, webhooks idempotentes y conciliación. Experiencia real con CoDi y los 6 MVPs del Hackatón México 2026.',
    audience: 'Comercios, plataformas y startups que necesitan cobrar en línea o por QR con confiabilidad.',
  },
  {
    title: 'Nube y DevOps',
    problem: 'Despliegues manuales, caída de servicios o facturas de nube sin control.',
    deliverable:
      'Contenedores, CI/CD, observabilidad básica y operación en VPS o nube (GCP, AWS, Azure) con costos controlados.',
    audience: 'Equipos que quieren desplegar con tranquilidad y sin depender de pasos manuales.',
  },
  {
    title: 'IA aplicada e integraciones MCP',
    problem: 'Conectar LLMs a datos o acciones reales sin control de permisos, auditoría ni límites claros.',
    deliverable:
      'Diseño de agentes y servidores MCP con permisos granulares, trazabilidad y seguridad desde el diseño.',
    audience: 'Empresas que buscan automatizar procesos con IA sin exponer sus sistemas internos.',
  },
];

export interface EngagementFormat {
  title: string;
  description: string;
  idealFor: string;
}

export const engagementFormats: EngagementFormat[] = [
  {
    title: 'Sesión única de revisión',
    description:
      'Diagnóstico focalizado sobre un problema concreto o una decisión de arquitectura que necesitas destrabar rápido.',
    idealFor: 'Equipos con una duda puntual antes de construir o desplegar.',
  },
  {
    title: 'Auditoría con documento',
    description:
      'Revisión de un sistema existente con hallazgos, riesgos, deuda técnica y un plan priorizado por impacto y costo.',
    idealFor: 'Negocios que necesitan claridad escrita antes de refactorizar o escalar.',
  },
  {
    title: 'Acompañamiento mensual a tu equipo',
    description:
      'Sesiones periódicas de diseño, revisión de decisiones técnicas y seguimiento para que lo acordado se implemente bien.',
    idealFor: 'CTOs y líderes técnicos que ejecutan cambios importantes en producción.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Llamada de diagnóstico (15 min, sin costo)',
    description: 'Entendemos el problema real, el contexto de tu equipo y si puedo ayudarte.',
  },
  {
    number: '02',
    title: 'Propuesta escrita',
    description: 'Alcance concreto, entregables claros y precio por caso, sin tarifas genéricas.',
  },
  {
    number: '03',
    title: 'Sesión / entrega',
    description:
      'Documento de arquitectura, revisión técnica o acompañamiento al equipo con las decisiones registradas.',
  },
  {
    number: '04',
    title: 'Seguimiento',
    description: 'Revisión posterior para confirmar que lo decidido se implementó bien en producción.',
  },
];
