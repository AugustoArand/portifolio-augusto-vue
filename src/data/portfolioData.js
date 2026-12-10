// Fonte de verdade de todos os dados do portfólio.
// As imagens/ícones são referenciados por "imageKey" / "iconKey" e resolvidos
// pelo composable usePortfolioData (que importa os assets locais).
// Em projetos você também pode usar "imageUrl" com uma URL externa — o
// composable dá preferência a imageUrl sobre imageKey.
// Para atualizar o site: edite este arquivo, faça commit e push na main.

export const defaultData = {
  about: {
    heroTitle: 'Augusto Santos',
    heroTagline: 'QA· DevOps · Linux',
    heroBio:
      'Apaixonado por motos e tecnologia, atualmente cursando <strong>Análise e Desenvolvimento de Sistemas</strong> e atuando como <strong>DevOps Junior</strong> na Ciberian Tecnologia. Certificado <strong>CPRE-FL</strong> pelo IREB.',
    heroTags: ['Openshift RedHat', 'Cloud', 'Linux', 'DevOps', 'Ruby'],
    linkedinUrl: 'https://www.linkedin.com/in/augusto-arandiba-b26b90105/',
    githubUrl: 'https://github.com/AugustoArand',
    stats: [
      { value: '2+', label: 'Anos de experiência' },
      { value: '7', label: 'Projetos concluídos' },
      { value: '12+', label: 'Tecnologias' },
      { value: '1', label: 'Certificação CPRE-FL' },
    ],
    bioCards: [
      {
        title: 'DevOps e Infraestrutura',
        text: 'Atuo como DevOps Jr na migração de aplicações legadas para OpenShift, com entrega contínua via ArgoCD, cloud Azure e monitoramento com Zabbix e Grafana. Administração e suporte de servidores Linux.',
      },
      {
        title: 'Qualidade e Automação',
        text: 'Base sólida em QA: testes manuais e automatizados, funcionais, não funcionais, de regressão e reteste. Automação integrada a pipelines CI/CD com GitHub Actions e Azure DevOps, e gestão de bugs no Jira.',
      },
      {
        title: 'Certificações',
        text: 'Certificação <strong>CPRE-FL</strong> (Engenharia de Requisitos — Nível Fundamental) pelo <strong>IREB</strong>. Aprendizado contínuo em CTFL.',
      },
    ],
  },

  projects: [
    {
      title: 'Sistema de Gerenciamento de Condomínios',
      description:
        'Sistema real desenvolvido para o gerenciamento dos espaços do condomínio e centralização de comunicados importantes.',
      tags: ['Vue.js', 'MongoDB', 'Express', 'Node.js'],
      link: 'https://agendamento-estrela-do-sol.vercel.app',
      repoUrl: 'https://github.com/AugustoArand',
      imageKey: 'sistemaCondominio',
      galleryKey: 'webCondominio',
    },
    {
      title: 'App Sistema de Gerenciamento de Condomínios',
      description:
        'Aplicativo o gerenciamento dos espaços do condomínio e centralização de comunicados importantes.',
      tags: ['Vue.js', 'Redis', 'Express', 'Node.js', 'MySQL'],
      link: '',
      repoUrl: '',
      imageKey: 'appCond01',
      galleryKey: 'appCondominio',
      galleryMode: 'portrait',
    },
    {
      title: 'Gerenciador de Exercícios',
      description:
        'Sistema de gerenciamento de atividades físicas com a biblioteca de geolocalização Leaflet.js.',
      tags: ['Javascript', 'CSS', 'HTML'],
      link: 'https://augustoarand.github.io/mapty-exercise/',
      repoUrl: 'https://github.com/AugustoArand/mapty-exercise',
      imageKey: 'mapty',
      galleryKey: 'gerenciamentoExercicios',
    },
    {
      title: 'Gerenciador e Consultor de Motos',
      description:
        'API REST desenvolvida para o gerenciamento de motos e consulta de informações técnicas.',
      tags: ['Fastify', 'Node.js', 'JavaScript'],
      link: 'https://api-fastify-harley-front.onrender.com',
      repoUrl: 'https://github.com/AugustoArand',
      imageKey: 'motoConsultor',
    },
    {
      title: 'Nexus Notes',
      description: 'Gerenciador de atividades e notas com integração IA, sistema de conexão de ideias, Kanban separado por espaços/projetos, Sistema de lembretes, checklists rápidos e anotações rápidas, biblioteca onde é possível importar pdf e realizar estudos e anotações',
      tags: ['Ruby on Rails 8', 'Vue.js', 'Vite',],
      link: '',
      repoUrl: '',
      imageKey: 'blocoNotas',
      galleryKey: 'nexusNotes',
    },
    {
      title: '[PRIVADO] Storm Ink',
      description: 'Portifolio de tatuagem desenvolvido em Vue.js + Nest.js + Vite',
      tags: ['Nest.Js', 'Vue.js', 'Node.js'],
      link: '',
      repoUrl: '',
      imageKey: 'tattoPortifolio',
    },
    {
      title: 'Pig Game',
      description: 'Um mini game desenvolvido através de JS, HTML e CSS.',
      tags: ['Javascript', 'CSS', 'HTML'],
      link: 'https://augustoarand.github.io/pig-game/',
      repoUrl: 'https://github.com/AugustoArand/pig-game',
      imageKey: 'pigGame',
    },
    {
      title: 'Guess My Number',
      description: 'Um mini game desenvolvido através de JS, HTML e CSS.',
      tags: ['Javascript', 'CSS', 'HTML'],
      link: 'https://augustoarand.github.io/guess-my-number/',
      repoUrl: 'https://github.com/AugustoArand/guess-my-number',
      imageKey: 'guessNumber',
    },
    {
      title: 'AirBNB Demo',
      description: 'Projeto desenvolvido em React + Next.js consumindo a API pública da Airbnb.',
      tags: ['React', 'Next.js'],
      link: '#',
      repoUrl: 'https://github.com/AugustoArand',
      imageKey: 'airBnbDemo',
    },
    {
      title: 'Simulador Conta Bancária',
      description: 'Desenvolvido em JS, CSS e HTML.',
      tags: ['Javascript', 'CSS', 'HTML'],
      link: 'https://augustoarand.github.io/Bank-App/',
      repoUrl: 'https://github.com/AugustoArand/Bank-App',
      imageKey: 'simuladorBanco',
    },
  ],

  stacks: [
    {
      label: '⚡ Frontend',
      stacks: [
        { name: 'Vue.js', iconKey: 'vue', level: 90 },
        { name: 'React', iconKey: 'react', level: 85 },
        { name: 'Javascript', iconKey: 'javascript', level: 80 },
      ],
    },
    {
      label: '🛠️ Backend',
      stacks: [
        { name: 'Node.js', iconKey: 'node', level: 88 },
        { name: 'Ruby on Rails', iconKey: 'ruby', level: 65 },
      ],
    },
    {
      label: '🧪 QA & Automação',
      stacks: [
        { name: 'Robot Framework', iconKey: 'robot', level: 75 },
        { name: 'Cypress', iconKey: 'cypress', level: 78 },
        { name: 'Postman', iconKey: 'postman', level: 92 },
        { name: 'Jmeter', iconKey: 'jmeter', level: 92 },
        { name: 'Playwright', iconKey: 'playwright', level: 40 },
      ],
    },
    {
      label: '🗄️ Banco de Dados & Gestão',
      stacks: [
        { name: 'PostgreSQL', iconKey: 'postgres', level: 80 },
        { name: 'MongoDB', iconKey: 'mongo', level: 92 },
        { name: 'Jira', iconKey: 'jira', level: 92 },
        { name: 'Github Actions', iconKey: 'github', level: 85 },
        { name: 'Redis', iconKey: 'redis', level: 50 },
      ],
    },
    {
      label: '☁️ DevOps & Infraestrutura',
      stacks: [
        { name: 'OpenShift', iconKey: 'openshift', level: 70 },
        { name: 'ArgoCD', iconKey: 'argocd', level: 65 },
        { name: 'Azure', iconKey: 'azure', level: 60 },
        { name: 'Linux', iconKey: 'linux', level: 75 },
        { name: 'Zabbix', iconKey: 'zabbix', level: 60 },
        { name: 'Grafana', iconKey: 'grafana', level: 70 },
      ],
    },
  ],

  articles: [
    {
      id: 11,
      title: 'Crítica da Razão Artificial: Kant, o mercado de IA e os limites da máquina',
      excerpt:
        'Uma reflexão sobre o que Kant tem a dizer sobre a inteligência artificial, o mercado que se formou ao redor dela e os seus limites.',
      date: '22 Nov 2026',
      category: 'Dev',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/pulse/cr%C3%ADtica-da-raz%C3%A3o-artificial-kant-o-mercado-de-e-os-limites-arandiba-oruaf',
    },
    {
      id: 10,
      title: 'Coloquei Rust no meu backend Rails. O resultado não foi o que eu esperava',
      excerpt:
        'Um relato sobre levar Rust para dentro de um backend Rails e o que essa experiência realmente me ensinou.',
      date: '21 Nov 2026',
      category: 'Dev',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/pulse/coloquei-rust-meu-backend-rails-o-resultado-n%C3%A3o-foi-que-arandiba-ab1mf/',
    },
    {
      id: 9,
      title: 'De QA a DevOps: a transição que começou antes de eu perceber',
      excerpt:
        'Se alguém me perguntasse quando decidi migrar para DevOps, eu não saberia apontar uma data.',
      date: '24 Out 2026',
      category: 'DevOps',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/feed/update/urn:li:activity:7519871321833566208/',
    },
    {
      id: 1,
      title:
        'QA Fullstack: O que é esperado de um QA em Tempos de Simbiose entre Dev e IA?',
      excerpt:
        'Mais um artigo de meus devaneios de fim de semana, onde gostaria de deixar uma reflexão também.',
      date: '13 Fev 2026',
      category: 'Qualidade de Software',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/posts/augusto-arandiba-b26b90105_mais-um-artigo-de-meus-devaneios-de-fim-de-activity-7441322726947991552-yHT1?utm_source=share&utm_medium=member_desktop&rcm=ACoAABqxc04BaZOpDNFb1PA22h--uhox89C3GII',
    },
    {
      id: 2,
      title:
        'Entre a Angústia de Heidegger e o Front-end: O que a filosofia ensina sobre aprender o novo.',
      excerpt:
        'Você já sentiu que o destino te lançou em um projeto para o qual você não se sentia pronto, mas que acabou te transformando?',
      date: '13 Fev 2026',
      category: 'Dev',
      readingTime: '4 min',
      link: 'https://www.linkedin.com/posts/augusto-arandiba-b26b90105_voc%C3%AA-j%C3%A1-sentiu-que-o-destino-te-lan%C3%A7ou-activity-7427915010812616704-e9YM?utm_source=share&utm_medium=member_desktop&rcm=ACoAABqxc04BaZOpDNFb1PA22h--uhox89C3GII',
    },
    {
      id: 3,
      title:
        'Dose Diária de CPRE-FL - Cap. 02 PRINCIPIOS FUNDAMENTAIS DA ENGENHARIA DE REQUISITOS',
      excerpt:
        'A principal proposta de valor do CPRE-FL é padronizar a comunicação. Muitos projetos falham não por incompetência técnica.',
      date: '10 Dez 2025',
      category: 'CPRE-FL',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/analytics/post-summary/urn:li:activity:7404692249500151808/?skipRedirect=true',
    },
    {
      id: 4,
      title: 'Dose Diária de CTFL Tester Foundation - Cap. 06 - Ferramentas de Teste',
      excerpt:
        'Neste artigo exploramos as principais ferramentas de teste segundo o CTFL Foundation Level',
      date: '29 Out 2025',
      category: 'CTFL-FL',
      readingTime: '4 min',
      link: 'https://www.linkedin.com/pulse/dose-diária-de-ctfl-tester-foundation-cap-06-teste-arandiba-e7fff/',
    },
    {
      id: 5,
      title: 'Dose Diária de CTFL Tester Foundation - Cap. 04 - Análise e Modelagem de Teste',
      excerpt:
        'Nesta etapa crucial do ciclo de vida de testes, o foco é em compreender, estruturar e desenhar a estratégia.',
      date: '22 Out 2025',
      category: 'CTFL-FL',
      readingTime: '4 min',
      link: 'https://www.linkedin.com/pulse/dose-diária-de-ctfl-tester-foundation-cap-04-análise-arandiba-4y5bf/',
    },
    {
      id: 6,
      title: 'Dose Diária de CTFL Agile Tester - Cap. 02 - Principios do Teste Ágil',
      excerpt:
        'Atividades de Teste e Desenvolvimento no contexto ágil e seus produtos de trabalho.',
      date: '06 Out 2025',
      category: 'CTFL-AT',
      readingTime: '4 min',
      link: 'https://www.linkedin.com/analytics/post-summary/urn:li:activity:7381144621973766146/?skipRedirect=true',
    },
    {
      id: 7,
      title: 'Dose Diária de CTFL Tester Foundation - Cap. 02 - Tipos de Teste.',
      excerpt:
        'Os níveis de teste no CTFL Syllabus são etapas completamente distintas dentro do processo de teste.',
      date: '09 Set 2025',
      category: 'CTFL-FL',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/analytics/post-summary/urn:li:activity:7371207686669012992/?skipRedirect=true',
    },
    {
      id: 8,
      title: 'Dose Diária CTFL Tester Foundation - Cap. 02',
      excerpt:
        'Os testes ao longo do SDLC descrevem os tipos de atividades realizadas em cada estágio do projeto.',
      date: '02 Set 2025',
      category: 'CTFL-FL',
      readingTime: '5 min',
      link: 'https://www.linkedin.com/analytics/post-summary/urn:li:activity:7368838098832568320/?skipRedirect=true',
    },
  ],

  // Wikis publicadas no Nexus Notes — exibidas na página /blog, na ordem abaixo.
  // Só "title" e "link" são obrigatórios; as tags viram filtros na página.
  // Exemplo:
  // {
  //   id: 1,
  //   title: 'Deploy com ArgoCD no OpenShift',
  //   excerpt: 'Resumo opcional em uma ou duas linhas.',
  //   date: '07 Dez 2026',
  //   category: 'DevOps',
  //   tags: ['kubernetes', 'gitops'],
  //   link: 'https://...',
  // },
  wikis: [
    {
      id: 2,
      title: 'Padrões de Design e Evolução de Aplicações',
      excerpt:
        'BFF, Strangler Fig, feature flags, ACL, branch by abstraction, parallel run, CDC, monolito modular, sidecar, circuit breaker e CQRS na modernização de legados.',
      date: '10 Dez 2026',
      category: 'Arquitetura',
      tags: ['Infraestrutura'],
      link: 'https://nexusnotes.com.br/wiki/o-aY04eY6v-gjYZwHKBh2lYJ1qghf14T7cVszDTCt-w',
    },
    {
      id: 1,
      title: 'Introdução: Boas Práticas e Fundamentos de Arquitetura de Sistemas',
      excerpt:
        'Trade-offs entre escalabilidade, custo e entrega; three tier, monolito vs microsserviços, containers, API gateway, load balancing, eventos, caching e multi-tenant.',
      date: '08 Dez 2026',
      category: 'Arquitetura',
      tags: ['Infraestrutura'],
      link: 'https://nexusnotes.com.br/wiki/7uiPXABo7hyTKe37WShj0g3HazaJ3mK0fNFh1S4bqAo',
    },
    {
      id: 3,
      title: 'CTFL-FL: Certified Tester Foundation Level',
      excerpt:
        'Guia de estudo da certificação: fundamentos do teste, teste no ciclo de vida, teste estático, análise e modelagem, gestão e ferramentas de teste.',
      date: '07 Jun 2026',
      category: 'Certificação',
      tags: ['Quality Assurance', 'Certificação'],
      link: 'https://nexusnotes.com.br/wiki/ES0HUUx4BOnTzOyVcqgaUKdp8WkQmGV9yX0YVtjYjvw',
    },
    {
      id: 4,
      title: 'CTFL-AT: Agile Tester',
      excerpt:
        'Desenvolvimento ágil e como o teste se integra a ele: princípios, práticas, técnicas e ferramentas em projetos ágeis.',
      date: '27 Mai 2026',
      category: 'Certificação',
      tags: ['Quality Assurance', 'Certificação'],
      link: 'https://nexusnotes.com.br/wiki/LTdxpuLJi25-0k-1LASwfmvYZj_wEC0lQ6-MYCg9BiY',
    },
    {
      id: 5,
      title: 'CPRE-FL: Engenharia de Requisitos',
      excerpt:
        'Guia de estudo da certificação: princípios, documentação, elaboração, processo, gestão de requisitos e ferramentas de suporte.',
      date: '12 Mai 2026',
      category: 'Certificação',
      tags: ['Engenharia de Requisitos', 'Certificação'],
      link: 'https://nexusnotes.com.br/wiki/Ljp5r4-2b_wwXUWokY3VTQjGdwh2gkmU_9iasSq6gu8',
    },
    {
      id: 6,
      title: 'AWS Cloud Practitioner',
      excerpt:
        'Modelos de nuvem, infraestrutura global e serviços AWS: EC2, ELB, VPC, mensageria, containers, RDS, EBS, EFS, FSx e Route 53.',
      date: '10 Abr 2026',
      category: 'Certificação',
      tags: ['Cloud', 'Infraestrutura', 'Certificação'],
      link: 'https://nexusnotes.com.br/wiki/9_5jqfonq2LWOWl8dhzzoGe9PJgHpALxK6Iym6hYI0U',
    },
    {
      id: 7,
      title: 'GH-900: GitHub Foundations',
      excerpt:
        'GitHub Flow, issues, discussions, gerenciamento da plataforma, Desktop e Mobile, billing, relatórios de uso e code scanning.',
      date: '10 Abr 2026',
      category: 'Certificação',
      tags: ['DevOps', 'Certificação'],
      link: 'https://nexusnotes.com.br/wiki/aoh2wadfNnsMfqLIbs8FQjhdmrSmCnO4k5Esii412n4',
    },
  ],

  contact: {
    name: 'Augusto Santos',
    role: 'QA · Full-Stack Developer · Test Automation',
    email: 'augustoarandiba@gmail.com',
    phone: '+55 (71) 98490-9210',
    location: 'Bahia, Brasil',
    githubUrl: 'https://github.com/AugustoArand',
    linkedinUrl: 'https://www.linkedin.com/in/augusto-arandiba-b26b90105/',
  },
}
