export const profile = {
  name: 'Felipe Ferreira',
  role: 'Desenvolvedor Full Stack Jr',
  headline: 'Transformo ideias em experiências digitais.',
  summary: 'Desenvolvedor Full Stack Jr em formação, interessado em construir aplicações web completas, APIs e integrações com foco em qualidade, usabilidade e aprendizado contínuo.',
  email: 'bferreirafelipe@gmail.com',
  github: 'https://github.com/Fbgg2k',
  linkedin: 'https://www.linkedin.com/in/fbferreiragg/'
}
export const technologies = [
  ['C#','.NET / Backend'],['Java','Backend'],['JavaScript','Frontend / Backend'],
  ['Python','Backend'],['TypeScript','Frontend / Backend'],['React','Frontend'],
  ['Angular','Frontend'],['Bootstrap','Frontend'],['Git','Versionamento'],
  ['GitHub','Repositórios'],['Node.js','Backend'],['Linux','Sistema operacional'],
  ['.NET MVC','Framework web'],['MongoDB','NoSQL'],['SQL','Banco de dados'],
  ['Apache','Servidor web'],['Nginx','Servidor web']
]
export const experiences = [
  {
    kind: 'work',
    period: 'Julho de 2024 — Janeiro de 2025',
    title: 'Full-Stack Web Developer — Grupo TecnoSpeed',
    description: 'Atuação no desenvolvimento de um e-commerce do zero, hospedado em nuvem, com integrações via API ponta a ponta entre front-end, back-end e banco de dados, além de automação fiscal para notas e boletos. Construção e integração com ReactJS, Vite, Node.js e TypeScript; modelagem e persistência com MongoDB. Trabalhei em ciclos de até duas semanas, entregas semanais, alinhamentos recorrentes com o monitor e encontros mensais ou quinzenais com a diretoria, usando Trello e GitHub para organização e versionamento.'
  },
  {
    kind: 'education',
    period: 'Julho de 2023 — Dezembro de 2026',
    title: 'Engenharia de Software (Bacharelado) — Anhanguera',
    description: 'Estrutura curricular focada na união entre teoria e prática em projetos e disciplinas aplicadas. Estudos em sistemas operacionais, redes, sistemas distribuídos, arquitetura de software, computação em nuvem e infraestrutura ágil; engenharia de requisitos, UML, modelagem de dados, bancos relacionais e NoSQL, qualidade, testes e segurança da informação; programação web e mobile, gestão de projetos e projetos de extensão aplicados a demandas reais.'
  },
  {
    kind: 'training',
    period: 'Certificações e cursos',
    title: 'Formação técnica e continuada',
    description: 'Técnico em Desenvolvimento de Sistemas pelo IFSULDEMINAS — Campus Poços de Caldas, concluído em fevereiro de 2025. Formação técnica na área de Informação e Comunicação voltada ao desenvolvimento de sistemas. Também concluí formações como Recode Pro 2023, Fullstack Jr pela Startse, MJV School Node.js/Angular e Alura Java/Spring Boot.'
  }
]
export const projects = [
  {
    name: 'E-commerce — Grupo TecnoSpeed',
    category: 'E-commerce',
    description: 'E-commerce completo desenvolvido na Residência de Software, com catálogo, carrinho, pagamento via Pix e emissão de notas fiscais por API.',
    stack: ['React', 'Vite', 'Node.js', 'MongoDB', 'Tailwind'],
    visual: 'commerce',
    previewTitle: 'Loja + checkout Pix',
    href: 'https://github.com/Fbgg2k/Projeto-ecommerce-Grupo-TecnoSpeed'
  },
  {
    name: 'Kogui',
    category: 'Aplicação web',
    description: 'Aplicação Angular integrada à PokéAPI pelo backend, com favoritos, autenticação JWT e grupos de batalha de até seis Pokémons.',
    stack: ['Angular', 'Python', 'SQLite', 'SQLAlchemy', 'JWT'],
    visual: 'battle',
    previewTitle: 'Monte sua equipe',
    href: 'https://github.com/Fbgg2k/desafio-kogui'
  },
  {
    name: 'Synesis Scribe',
    category: 'IA & automação',
    description: 'Frontend Next.js para o ecossistema Synesis Bio, com dashboard, chat inteligente, voz, calendário e integrações com Chatwoot e n8n.',
    stack: ['Next.js', 'Chatwoot', 'n8n', 'Supabase', 'LLM'],
    visual: 'assistant',
    previewTitle: 'Assistente inteligente',
    href: 'https://github.com/Fbgg2k/Synesis-Scribe'
  }
]