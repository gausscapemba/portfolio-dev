export const portfolio = {
  name: 'Gauss de Sousa Capemba',
  role: 'Full Stack Developer',
  location: 'Luanda, Angola',
  email: 'gausscapemba@gmail.com',
  phone: '+244 935 395 394',
  linkedinUrl: 'https://linkedin.com/in/gauss-de-sousa-capemba',
  profile: 'Sou Full Stack Developer em Luanda e licenciado em Engenharia Informática. Tenho experiência no desenvolvimento de sistemas internos, APIs e interfaces, além de experiência no ensino e na coordenação de cursos. Trabalho com tecnologias como Vue.js, Node.js, Express e MariaDB.',
  introduction: 'Desenvolvo aplicações web, APIs e sistemas internos. Estou disponível para conversar sobre oportunidades profissionais, parcerias e projectos freelance.',
  education: {
    degree: 'Licenciatura em Engenharia Informática',
    institution: 'Universidade de Luanda',
    year: '2021',
  },
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Intermédio' },
  ],
  skills: [
    { name: 'Backend & APIs', icon: 'server', items: ['Node.js', 'Express', 'Laravel', 'REST', 'JWT'] },
    { name: 'Frontend', icon: 'layout', items: ['Vue.js', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'Python', 'AngularJS*'] },
    { name: 'Dados', icon: 'database', items: ['MySQL', 'MariaDB', 'PostgreSQL', 'Modelagem relacional'] },
    { name: 'Qualidade', icon: 'check', items: ['Testes unitários', 'Integração', 'Regressão', 'Documentação'] },
    { name: 'Ferramentas & cloud', icon: 'cloud', items: ['Git', 'Docker', 'Postman', 'Jira', 'Render', 'Vercel', 'n8n'] },
    { name: 'IA no desenvolvimento', icon: 'sparkles', items: ['Codex', 'Claude', 'ChatGPT', 'Multi-agentes'] },
  ],
  approach: [
    {
      title: 'Compreender o contexto',
      description: 'Alinho expectativas, clarifico requisitos e compreendo as necessidades da equipa.',
      icon: 'message',
    },
    {
      title: 'Definir a abordagem',
      description: 'Planeamos a estrutura dos dados, as APIs e a interface de acordo com o projecto.',
      icon: 'route',
    },
    {
      title: 'Desenvolver e validar',
      description: 'Desenvolvo, testo e ajusto com base no feedback.',
      icon: 'code',
    },
    {
      title: 'Entregar e apoiar',
      description: 'Documento a solução e apoio quem vai utilizá-la.',
      icon: 'check',
    },
  ],
  offerings: [
    {
      title: 'Desenvolvimento Full Stack',
      description: 'Aplicações web e sistemas internos, do backend à interface.',
      icon: 'layout',
    },
    {
      title: 'APIs e bases de dados',
      description: 'Serviços REST e dados relacionais bem estruturados.',
      icon: 'database',
    },
    {
      title: 'Qualidade e validação',
      description: 'Testes e documentação para entregas fiáveis.',
      icon: 'check',
    },
    {
      title: 'Colaboração em equipas e projectos',
      description: 'Reforço técnico para equipas e desenvolvimento de projectos por parceria ou freelance.',
      icon: 'users',
    },
  ],
  experience: [
    {
      company: 'Quimicoil',
      period: 'Jun 2026 — presente',
      title: 'Programador Júnior (efectivo)',
      previousRole: 'Programador Estagiário · Jun 2025 — Jun 2026',
      icon: 'briefcase',
      achievements: [
        'Portal interno de contactos — Vue.js, Node.js/Express.',
        'Gestão de activos, frota e stock — Vue.js, Node.js/Express, MariaDB.',
        'Requisitos, testes, documentação e apoio aos utilizadores.',
      ],
    },
    {
      company: 'Instituto Politécnico Privado Mukweto',
      period: '2023 — 2025',
      title: 'Coordenador do curso de Informática, Professor e Orientador',
      icon: 'school',
      achievements: [
        'Coordenação do curso e ensino de TIC, programação e reparação informática.',
        'Orientação de trabalhos de fim de curso, do tema à apresentação.',
      ],
    },
  ],
  projects: [
    {
      name: 'FastCV',
      description: 'Plataforma gratuita de criação de currículos, pensada para ajudar quem enfrenta dificuldades em preparar um currículo.',
      url: 'https://fastcv-kohl.vercel.app',
    },
    {
      name: 'TouperaBooks',
      description: 'Aplicação para gerir colecções pessoais de livros, acompanhar o progresso da leitura e encontrar conteúdos para estudar de forma mais direccionada.',
    },
    {
      name: 'NomeSeguro',
      description: 'Plataforma para verificar nomes empresariais junto do Guiché Único e sugerir opções alinhadas com cada negócio.',
    },
  ],
}
