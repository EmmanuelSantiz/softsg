export interface HackathonProject {
  name: string;
  summary: string;
  status: string;
  demoUrl?: string;
  peyUrl?: string;
  codeUrl?: string;
  devpostUrl?: string;
  note?: string;
  maintenance?: boolean;
  tags?: string[];
  image?: string;
  caseStudyUrl?: string;
}

export const peyProjects: HackathonProject[] = [
  {
    name: "Tak'in",
    summary:
      'Caja por QR para tienditas y vendedores: crea la venta, genera cobro CoDi exacto y confirma al instante, sin terminal ni comisión.',
    status: 'Demo en vivo',
    demoUrl: 'https://takin.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M83BFD5HZVSBV7WE4JGGMP2V',
    caseStudyUrl: '/casos/takin',
    tags: ['CoDi', 'QR', 'Tiempo real'],
  },
  {
    name: 'Pochteca',
    summary:
      'Checkout CoDi «drop-in» para tiendas en línea: el cliente paga desde su app bancaria y la tienda recibe confirmación por webhook.',
    status: 'Demo en vivo',
    demoUrl: 'https://pochteca.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M8NCH3N9Q2RKF7S6YWG5FCEW',
    tags: ['CoDi', 'Webhooks', 'Checkout'],
  },
  {
    name: 'A Medias',
    summary:
      'Cobro por QR en restaurantes: cada comensal ve su cuenta, divide, agrega propina y paga su parte con CoDi sin esperar al mesero.',
    status: 'Demo en vivo',
    demoUrl: 'https://amedias.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M84TMPBD07VY5JRXWSEAMRYX',
    tags: ['CoDi', 'QR', 'Cuenta dividida'],
  },
  {
    name: 'Guesa',
    summary:
      'Tandas digitales con cobro CoDi: turnos, pagos de integrantes y control de la tanda sin perseguir a nadie.',
    status: 'Demo en vivo',
    demoUrl: 'https://guesa.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M83DTG361WSV1H1AN5BARK57',
    tags: ['CoDi', 'Tandas', 'Control de pagos'],
  },
  {
    name: 'Sube y Paga',
    summary: 'Cobro de pasaje en taxis y combis por QR con pase pagado firmado.',
    status: 'Demo en vivo',
    demoUrl: 'https://subeypaga.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9PV2B04573RB399X507S9MQ',
    tags: ['CoDi', 'QR', 'Pase firmado'],
  },
  {
    name: 'Tlahtolli MCP',
    summary:
      'Servidor MCP para generar cobros y solicitar pagos desde un asistente de IA (LLM). Solo cobro, no dispersión.',
    status: 'Demo en vivo',
    demoUrl: 'https://tlahtolli.softsg.cloud/',
    peyUrl: 'https://pey.build/evento/hackaton-mexico-2026/proyecto/01M9PTZ04M0TETDGK6T4HWSFD5',
    note: 'Pide cuenta únicamente para configurar cobros. La API usada es solo de cobro.',
    tags: ['MCP', 'LLM', 'CoDi'],
  },
];

export const otherProjects: HackathonProject[] = [
  {
    name: 'Vitrina',
    summary:
      'Ecommerce multitienda listo en minutos: cada marca tiene su catálogo, inventario, cupones, clientes propios y pagos con tarjeta vía Stripe.',
    status: 'Demo en vivo',
    demoUrl: 'https://vitrina.softsg.cloud/',
    caseStudyUrl: '/casos/vitrina',
    tags: ['Multitienda', 'Stripe', 'MariaDB'],
  },
  {
    name: 'GrafoERP',
    summary:
      'ERP sobre base de datos de grafos (Neo4j), presentado en Relate by Neo4j.',
    status: 'Código público',
    codeUrl: 'https://github.com/EmmanuelSantiz/grafo-erp',
    devpostUrl: 'https://devpost.com/software/grafoerp',
    tags: ['Python', 'Neo4j', 'Grafos'],
  },
  {
    name: 'Supuestos vivos',
    summary:
      'Cotizador con supuestos vivos (Next.js + AWS Amplify Gen 2) para Amplify Your Ideas.',
    status: 'En construcción',
    codeUrl: 'https://github.com/EmmanuelSantiz/supuestos-vivos',
    note: 'Cierre del hackatón: 15 de enero de 2027.',
    tags: ['TypeScript', 'Next.js', 'Amplify Gen 2'],
  },
];
