export type Language = 'pt-BR' | 'en'

export const translations = {
  'pt-BR': {
    pageTitle: 'Felipe Ferreira | Desenvolvedor Full Stack',
    pageDescription: 'Felipe Ferreira — Desenvolvedor Full Stack.',
    nav: {
      label: 'Navegação principal',
      home: 'Felipe Ferreira — início',
      about: 'Sobre',
      skills: 'Tecnologias',
      experience: 'Experiência',
      projects: 'Projetos',
      contact: 'Contato',
      techSites: 'Sites oficiais das tecnologias',
      officialSite: 'site oficial',
      enableLightTheme: 'Ativar tema claro',
      enableDarkTheme: 'Ativar tema escuro',
      lightTheme: 'Tema claro',
      darkTheme: 'Tema escuro',
      switchToEnglish: 'Mudar idioma para inglês',
      switchToPortuguese: 'Mudar para português do Brasil',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu'
    },
    hero: {
      availability: 'Disponível para oportunidades',
      greeting: 'Olá, eu sou',
      resume: 'Currículo',
      country: 'Brasil',
      nextStep: 'Desenvolvendo o próximo passo',
      description: 'Exploro tecnologia, design e código para criar soluções úteis e experiências intuitivas.',
      creativity: 'Criatividade + código',
      visualCaption: 'Construindo experiências digitais',
      scrollCue: 'Explore'
    },
    about: {
      eyebrow: '01 / SOBRE',
      title: 'Um pouco sobre mim',
      description: 'Tecnologia, aprendizado contínuo e vontade de transformar problemas em soluções.',
      cardTitle: 'Desenvolvimento com propósito',
      summarySuffix: 'Gosto de aprender novas ferramentas, compreender desafios e evoluir continuamente como profissional.',
      currentFocus: 'Atualmente direciono meus estudos para desenvolvimento Full Stack, conectando interfaces, regras de negócio, APIs e persistência de dados.',
      education: 'Formação',
      educationValue: 'Engenharia de Software e Desenvolvimento de Sistemas',
      professionalFocus: 'Foco profissional',
      professionalFocusValue: 'Desenvolvimento Full Stack',
      interests: 'Interesses',
      interestsValue: 'Web, APIs, qualidade de software e boas práticas'
    },
    skills: {
      eyebrow: '02 / TECNOLOGIAS',
      title: 'Ferramentas que utilizo',
      description: 'Tecnologias com as quais estudo, pratico e desenvolvo projetos.',
      carouselLabel: 'Tecnologias do portfólio',
      listLabel: 'Lista de tecnologias',
      carouselRoleDescription: 'carrossel'
    },
    experience: {
      eyebrow: '03 / TRAJETÓRIA',
      title: 'Experiência & formação',
      description: 'Marcos da minha caminhada profissional e de aprendizado.'
    },
    projects: {
      eyebrow: '04 / PROJETOS',
      title: 'Projetos em destaque',
      description: 'Experimentos, desafios e aplicações que fazem parte da minha evolução como desenvolvedor.',
      filterLabel: 'Filtrar projetos por categoria',
      all: 'Todos',
      projectLabel: 'PROJETO',
      featured: 'DESTAQUE',
      repository: 'Ver repositório'
    },
    contact: {
      eyebrow: '05 / CONTATO',
      title: 'Vamos construir algo',
      emphasizedTitle: 'incrível?',
      description: 'Estou aberto a trocar ideias, conhecer projetos e conversar sobre oportunidades na área de tecnologia.'
    },
    footer: {
      builtWith: 'Feito com',
      techStack: 'Tecnologias utilizadas no site'
    }
  },
  en: {
    pageTitle: 'Felipe Ferreira | Full Stack Developer',
    pageDescription: 'Felipe Ferreira — Full Stack Developer.',
    nav: {
      label: 'Main navigation',
      home: 'Felipe Ferreira — home',
      about: 'About',
      skills: 'Technologies',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      techSites: 'Official technology websites',
      officialSite: 'official website',
      enableLightTheme: 'Switch to light theme',
      enableDarkTheme: 'Switch to dark theme',
      lightTheme: 'Light theme',
      darkTheme: 'Dark theme',
      switchToEnglish: 'Switch to English',
      switchToPortuguese: 'Switch to Brazilian Portuguese',
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    },
    hero: {
      availability: 'Open to opportunities',
      greeting: 'Hello, I am',
      resume: 'Resume (Portuguese PDF)',
      country: 'Brazil',
      nextStep: 'Building the next step',
      description: 'I explore technology, design, and code to create useful solutions and intuitive experiences.',
      creativity: 'Creativity + code',
      visualCaption: 'Building digital experiences',
      scrollCue: 'Explore'
    },
    about: {
      eyebrow: '01 / ABOUT',
      title: 'A little about me',
      description: 'Technology, continuous learning, and a drive to turn problems into solutions.',
      cardTitle: 'Purpose-driven development',
      summarySuffix: 'I enjoy learning new tools, understanding challenges, and continuously growing as a professional.',
      currentFocus: 'I am currently focusing my studies on full-stack development, connecting interfaces, business logic, APIs, and data persistence.',
      education: 'Education',
      educationValue: 'Software Engineering and Systems Development',
      professionalFocus: 'Professional focus',
      professionalFocusValue: 'Full Stack Development',
      interests: 'Interests',
      interestsValue: 'Web, APIs, software quality, and best practices'
    },
    skills: {
      eyebrow: '02 / TECHNOLOGIES',
      title: 'Tools I use',
      description: 'Technologies I study, practice, and use to build projects.',
      carouselLabel: 'Portfolio technologies',
      listLabel: 'Technology list',
      carouselRoleDescription: 'carousel'
    },
    experience: {
      eyebrow: '03 / JOURNEY',
      title: 'Experience & education',
      description: 'Milestones in my professional and learning journey.'
    },
    projects: {
      eyebrow: '04 / PROJECTS',
      title: 'Featured projects',
      description: 'Experiments, challenges, and applications that are part of my growth as a developer.',
      filterLabel: 'Filter projects by category',
      all: 'All',
      projectLabel: 'PROJECT',
      featured: 'FEATURED',
      repository: 'View repository'
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: "Let's build something",
      emphasizedTitle: 'amazing?',
      description: "I'm open to exchanging ideas, exploring projects, and discussing opportunities in technology."
    },
    footer: {
      builtWith: 'Built with',
      techStack: 'Technologies used on this site'
    }
  }
} as const
