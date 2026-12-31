export interface GitHubRepo {
  name: string;
  language: string;
  description: string;
  url: string;
  tag: string;
}

export const featuredRepos: GitHubRepo[] = [
  {
    name: 'laya-guard',
    language: 'Python',
    description: 'Herramienta open source de seguridad para agentes de IA.',
    url: 'https://github.com/EmmanuelSantiz/laya-guard',
    tag: 'Apache 2.0',
  },
  {
    name: 'grafo-erp',
    language: 'Python',
    description: 'ERP modelado sobre base de datos de grafos (Neo4j).',
    url: 'https://github.com/EmmanuelSantiz/grafo-erp',
    tag: 'Relate by Neo4j',
  },
  {
    name: 'supuestos-vivos',
    language: 'TypeScript',
    description: 'Cotizador con supuestos vivos en Next.js y AWS Amplify Gen 2.',
    url: 'https://github.com/EmmanuelSantiz/supuestos-vivos',
    tag: 'En construcción',
  },
];
