import { Streamdown } from "streamdown";

export const POSTS = [
  {
    id: "1",
    author: "Prof. Naldo",
    authorRole: "Professor",
    discipline: "Disciplina de historia",
    title: "DICAS DE COMO ESTUDAR PARA AS PROXIMAS AVALIAÇÕES",
    excerpt: "Estudar de forma eficaz vai além de passar horas com os livros. Envolve estratégias inteligentes, organização e autocuidado. Prepare-se para otimizar seu tempo e melhorar a retenção do conteúdo com estas ...",
    content: `Estudar de forma eficaz vai além de passar horas com os livros. Envolve estratégias inteligentes, organização e autocuidado.

**1. Crie um cronograma de estudos**
Organize seu tempo de forma eficiente, definindo horários específicos para cada disciplina. Evite estudar por longos períodos sem pausas.

**2. Use técnicas de memorização**
A técnica Pomodoro (25 minutos de estudo + 5 de pausa) é altamente eficaz. Combine com mapas mentais para visualizar conexões entre os conteúdos.

**3. Pratique com exercícios anteriores**
Resolver questões de provas anteriores é uma das melhores formas de se preparar. Isso familiariza você com o estilo das perguntas e identifica pontos fracos.

**4. Cuide do sono e alimentação**
Um cérebro bem descansado absorve e retém informações muito melhor. Durma pelo menos 8 horas antes das avaliações.

**5. Forme grupos de estudo**
Estudar em grupo permite trocar conhecimentos, esclarecer dúvidas e manter a motivação alta.`,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    hashtags: ["#estudo", "#historia"],
    likes: 10,
    comments: 10,
    shares: 10,
    views: 10,
    date: "04/12/2025 20:55",
    commentList: [
      {
        id: "c1",
        author: "Maria Santos",
        date: "04/12/2025 20:55",
        content: "Digno de Nota Máxima!\n\nEste artigo sobre as melhores formas de estudo é um verdadeiro divisor de águas!\n\nA maneira como as técnicas são apresentadas unindo embasamento científico à praticidade do dia a dia torna o aprendizado muito mais leve e organizado. É raro encontrar um guia que consiga ser tão direto ao ponto e, ao mesmo tempo, tão inspirador.\n\nUma leitura obrigatória para quem deseja dominar o próprio conhecimento com inteligência e eficiência. Parabéns pelo conteúdo transformador!",
        likes: 10,
      }
    ]
  },
  {
    id: "2",
    author: "Prof. Cleber",
    authorRole: "Professor",
    discipline: "Disciplina de matematica",
    title: "INTRODUÇÃO AOS DIAGRAMAS DE VENN",
    excerpt: "Os diagramas de Venn são ferramentas visuais poderosas para representar conjuntos e suas relações. Aprenda como utilizá-los de forma eficaz ...",
    content: `Os diagramas de Venn são ferramentas visuais poderosas para representar conjuntos e suas relações.

**O que são Diagramas de Venn?**
Criados pelo matemático John Venn em 1880, esses diagramas usam círculos sobrepostos para mostrar relações entre diferentes grupos ou conjuntos.

**Aplicações práticas:**
- União de conjuntos (A ∪ B)
- Interseção de conjuntos (A ∩ B)
- Diferença de conjuntos (A - B)
- Complemento de conjuntos

**Dica de estudo:**
Pratique desenhando diagramas para situações do cotidiano antes de aplicar em problemas matemáticos complexos.`,
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    hashtags: ["#matematica", "#conjuntos"],
    likes: 8,
    comments: 5,
    shares: 3,
    views: 45,
    date: "03/12/2025 14:30",
    commentList: []
  },
  {
    id: "3",
    author: "Ana Costa",
    authorRole: "Aluno",
    discipline: "Ciências",
    title: "RESUMO: SISTEMA SOLAR E PLANETAS",
    excerpt: "Compilei um resumo completo sobre o sistema solar para ajudar nos estudos de ciências. Inclui características de cada planeta ...",
    content: `Resumo completo sobre o Sistema Solar para facilitar seus estudos!

**O Sol**
Estrela central do nosso sistema, responsável por 99,86% da massa total.

**Planetas Rochosos (Internos)**
- Mercúrio: menor planeta, sem atmosfera significativa
- Vênus: mais quente, rotação retrógrada
- Terra: único com vida conhecida
- Marte: planeta vermelho, possui as maiores montanhas do sistema solar

**Planetas Gasosos (Externos)**
- Júpiter: maior planeta, Grande Mancha Vermelha
- Saturno: anéis espetaculares de gelo e rocha
- Urano: rotação inclinada 98°
- Netuno: ventos mais fortes do sistema solar`,
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&q=80",
    hashtags: ["#ciencias", "#sistemasolar"],
    likes: 15,
    comments: 7,
    shares: 12,
    views: 89,
    date: "02/12/2025 09:15",
    commentList: []
  },
];

export const RANKING = [
  { position: 1, name: "João Silva", xp: 950, maxXp: 1000 },
  { position: 2, name: "Maria Santos", xp: 920, maxXp: 1000 },
  { position: 3, name: "Pedro Costa", xp: 900, maxXp: 1000 },
  { position: 4, name: "Ana Oliveira", xp: 880, maxXp: 1000 },
  { position: 5, name: "Você", xp: 850, maxXp: 1000 },
];

export const DISCIPLINES = [
  {
    id: "mat",
    name: "Matemática",
    teacher: "José Silva",
    icon: "📐",
    description: "Explore conceitos fundamentais de álgebra, geometria e cálculo. Desenvolva habilidades de resolução de problemas e raciocínio lógico.",
    deadline: "30/06/2026",
    stats: { aulas: 24, exercicios: 120, tarefas: 8, relatorios: 2 },
    topics: [
      {
        id: "t1",
        name: "Álgebra Básica",
        completed: true,
        activities: [
          { id: "a1", name: "Exercícios de Equações", icon: "📝" },
          { id: "a2", name: "Prova de Álgebra", icon: "✏️" },
        ]
      },
      {
        id: "t2",
        name: "Geometria Plana",
        completed: false,
        activities: [
          { id: "a3", name: "Construção de Figuras", icon: "🎨" },
          { id: "a4", name: "Cálculo de Áreas", icon: "📊" },
        ]
      },
    ],
    deadlines: [
      { name: "Entrega de Exercícios", date: "10/05", time: "23:59", xp: 50, completed: true },
      { name: "Prova Parcial", date: "15/05", time: "14:00", xp: 100, completed: false },
    ]
  },
  {
    id: "hist",
    name: "História",
    teacher: "Naldo Santos",
    icon: "📚",
    description: "Mergulhe nos eventos que moldaram o mundo. Compreenda contextos históricos e desenvolva pensamento crítico.",
    deadline: "30/06/2026",
    stats: { aulas: 20, exercicios: 80, tarefas: 6, relatorios: 3 },
    topics: [
      {
        id: "t3",
        name: "Idade Média",
        completed: true,
        activities: [
          { id: "a5", name: "Leitura de Textos", icon: "📖" },
          { id: "a6", name: "Debate em Classe", icon: "💬" },
        ]
      },
    ],
    deadlines: [
      { name: "Trabalho sobre Feudalismo", date: "12/05", time: "23:59", xp: 75, completed: false },
    ]
  },
  {
    id: "cien",
    name: "Ciências",
    teacher: "Carla Mendes",
    icon: "🔬",
    description: "Descubra os mistérios da natureza através de experimentos e investigações científicas.",
    deadline: "30/06/2026",
    stats: { aulas: 22, exercicios: 100, tarefas: 7, relatorios: 4 },
    topics: [
      {
        id: "t4",
        name: "Sistema Solar",
        completed: false,
        activities: [
          { id: "a7", name: "Pesquisa sobre Planetas", icon: "🪐" },
          { id: "a8", name: "Modelo 3D do Sistema Solar", icon: "🎯" },
        ]
      },
    ],
    deadlines: [
      { name: "Apresentação do Projeto", date: "20/05", time: "14:00", xp: 100, completed: false },
    ]
  },
];

export const SHOP_ITEMS = [
  { id: "netflix", name: "Netflix Premium", description: "3 meses grátis", price: 250, image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=100&q=80", bg: "#E50914" },
  { id: "spotify", name: "Spotify Premium", description: "2 meses grátis", price: 180, image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80", bg: "#1DB954" },
  { id: "disney", name: "Disney+", description: "1 mês grátis", price: 150, image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=100&q=80", bg: "#113CCF" },
  { id: "youtube", name: "YouTube Premium", description: "2 meses grátis", price: 200, image: "https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=100&q=80", bg: "#FF0000" },
  { id: "capivara1", name: "Capivara Feliz", description: "Figurinha rara", price: 50, emoji: "🦫", bg: "#8B4513" },
  { id: "capivara2", name: "Capivara Nerd", description: "Figurinha épica", price: 75, emoji: "🤓", bg: "#4169E1" },
  { id: "capivara3", name: "Capivara Campeã", description: "Figurinha lendária", price: 100, emoji: "🏆", bg: "#FFD700" },
];

export const INVENTORY_ITEMS = [
  { id: "netflix", name: "Netflix Premium", description: "3 meses", emoji: "🎬", quantity: 1 },
  { id: "capivara1", name: "Capivara Feliz", description: "Figurinha", emoji: "🦫", quantity: 3 },
];

export const ADMIN_STUDENTS = [
  { id: "2024001", name: "Ana Silva", course: "Engenharia", period: "3°", grade: 8.7, status: "Ativo", email: "ana.silva@escola.com", turma: "ENG-24A", frequencia: 92, atividades: 15, nivel: "Graduação", disciplina: "Física I" },
  { id: "2024002", name: "João Santos", course: "Medicina", period: "5°", grade: 9.2, status: "Ativo", email: "joao.santos@escola.com", turma: "MED-24B", frequencia: 88, atividades: 18, nivel: "Graduação", disciplina: "Anatomia I" },
  { id: "2024003", name: "Maria Oliveira", course: "Direito", period: "2°", grade: 7.8, status: "Ativo", email: "maria.oliveira@escola.com", turma: "DIR-24A", frequencia: 75, atividades: 10, nivel: "Graduação", disciplina: "Direito Civil" },
  { id: "2024004", name: "Pedro Costa", course: "Administração", period: "4°", grade: 8.3, status: "Ativo", email: "pedro.costa@escola.com", turma: "ADM-24C", frequencia: 85, atividades: 12, nivel: "Graduação", disciplina: "Gestão Empresarial" },
  { id: "2024005", name: "Carla Souza", course: "Engenharia", period: "1°", grade: 9.0, status: "Ativo", email: "carla.souza@escola.com", turma: "ENG-24B", frequencia: 95, atividades: 20, nivel: "Graduação", disciplina: "Cálculo I" },
  { id: "2024006", name: "Lucas Ferreira", course: "Medicina", period: "3°", grade: 8.5, status: "Ativo", email: "lucas.ferreira@escola.com", turma: "MED-24A", frequencia: 90, atividades: 16, nivel: "Graduação", disciplina: "Fisiologia" },
  { id: "2024007", name: "Rafael Lima", course: "Computação", period: "2°", grade: 9.4, status: "Ativo", email: "rafael.lima@escola.com", turma: "CC-24A", frequencia: 97, atividades: 22, nivel: "Graduação", disciplina: "Algoritmos" },
  { id: "2024008", name: "Fernanda Costa", course: "Física", period: "1°", grade: 8.3, status: "Ativo", email: "fernanda.costa@escola.com", turma: "FIS-24A", frequencia: 82, atividades: 11, nivel: "Graduação", disciplina: "Mecânica Quântica" },
  { id: "2024009", name: "Beatriz Silva", course: "Matemática", period: "1°", grade: 8.9, status: "Ativo", email: "beatriz.silva@escola.com", turma: "MAT-24A", frequencia: 88, atividades: 14, nivel: "Ensino Médio", disciplina: "Álgebra" },
  { id: "2024010", name: "Carlos Mendes", course: "Matemática", period: "2°", grade: 7.5, status: "Ativo", email: "carlos.mendes@escola.com", turma: "MAT-24B", frequencia: 80, atividades: 9, nivel: "Ensino Médio", disciplina: "Geometria" },
  { id: "2024011", name: "Diana Rocha", course: "Português", period: "3°", grade: 8.6, status: "Ativo", email: "diana.rocha@escola.com", turma: "PORT-24A", frequencia: 91, atividades: 13, nivel: "Ensino Médio", disciplina: "Literatura" },
];

export const ADMIN_TEACHERS = [
  { id: "t1", name: "Dr. Roberto Almeida", initials: "DR", department: "Engenharia", disciplines: "Cálculo I, Física", status: "Ativo", email: "roberto.almeida@escola.com", phone: "(11) 98765-4321", nivel: "Graduação", disciplina: "Cálculo I" },
  { id: "t2", name: "Dra. Juliana Pereira", initials: "DJ", department: "Medicina", disciplines: "Anatomia, Fisiologia", status: "Ativo", email: "juliana.pereira@escola.com", phone: "(11) 98765-4322", nivel: "Graduação", disciplina: "Anatomia I" },
  { id: "t3", name: "Dr. Carlos Mendes", initials: "DC", department: "Direito", disciplines: "Direito Civil, Constitucional", status: "Ativo", email: "carlos.mendes@escola.com", phone: "(11) 98765-4323", nivel: "Graduação", disciplina: "Direito Civil" },
  { id: "t4", name: "Profa. Amanda Lima", initials: "PA", department: "Administração", disciplines: "Gestão, Marketing", status: "Ativo", email: "amanda.lima@escola.com", phone: "(11) 98765-4324", nivel: "Graduação", disciplina: "Gestão Empresarial" },
  { id: "t5", name: "Prof. Ricardo Santos", initials: "RS", department: "Computação", disciplines: "Algoritmos, POO", status: "Ativo", email: "ricardo.santos@escola.com", phone: "(11) 98765-4325", nivel: "Graduação", disciplina: "Algoritmos" },
  { id: "t6", name: "Profa. Mariana Costa", initials: "MC", department: "Enfermagem", disciplines: "Anatomia, Cuidados", status: "Ativo", email: "mariana.costa@escola.com", phone: "(11) 98765-4326", nivel: "Graduação", disciplina: "Anatomia" },
  { id: "t7", name: "Prof. José Silva", initials: "JS", department: "Matemática", disciplines: "Álgebra, Geometria", status: "Ativo", email: "jose.silva@escola.com", phone: "(11) 98765-4327", nivel: "Ensino Médio", disciplina: "Álgebra" },
  { id: "t8", name: "Profa. Paula Ferreira", initials: "PF", department: "Português", disciplines: "Literatura, Redação", status: "Ativo", email: "paula.ferreira@escola.com", phone: "(11) 98765-4328", nivel: "Ensino Médio", disciplina: "Literatura" },
];

export const ADMIN_COURSES = [
  { id: "ENG-001", name: "Engenharia Civil", duration: "5 anos", students: 320, disciplines: 48, shift: "Integral", coordinator: "Dr. Roberto Almeida", area: "Exatas e Tecnologia", color: "#2196F3", nivel: "Graduação" },
  { id: "CC-001", name: "Ciência da Computação", duration: "4 anos", students: 192, disciplines: 40, shift: "Noturno", coordinator: "Prof. Ricardo Santos", area: "Exatas e Tecnologia", color: "#9C27B0", nivel: "Graduação" },
  { id: "FIS-001", name: "Física", duration: "4 anos", students: 85, disciplines: 36, shift: "Matutino", coordinator: "Dr. Paulo Ribeiro", area: "Exatas e Tecnologia", color: "#00BCD4", nivel: "Graduação" },
  { id: "MED-001", name: "Medicina", duration: "6 anos", students: 280, disciplines: 52, shift: "Integral", coordinator: "Dra. Juliana Pereira", area: "Saúde e Biológicas", color: "#F44336", nivel: "Graduação" },
  { id: "ENF-001", name: "Enfermagem", duration: "4 anos", students: 165, disciplines: 38, shift: "Integral", coordinator: "Profa. Mariana Costa", area: "Saúde e Biológicas", color: "#E91E63", nivel: "Graduação" },
  { id: "FISIO-001", name: "Fisioterapia", duration: "4 anos", students: 120, disciplines: 36, shift: "Matutino", coordinator: "Dr. Fernando Silva", area: "Saúde e Biológicas", color: "#FF5722", nivel: "Graduação" },
  { id: "DIR-001", name: "Direito", duration: "5 anos", students: 245, disciplines: 42, shift: "Noturno", coordinator: "Dr. Carlos Mendes", area: "Humanas e Sociais", color: "#795548", nivel: "Graduação" },
  { id: "ADM-001", name: "Administração", duration: "4 anos", students: 210, disciplines: 38, shift: "Matutino", coordinator: "Profa. Amanda Lima", area: "Humanas e Sociais", color: "#4CAF50", nivel: "Graduação" },
  { id: "PSI-001", name: "Psicologia", duration: "5 anos", students: 145, disciplines: 40, shift: "Vespertino", coordinator: "Dra. Beatriz Martins", area: "Humanas e Sociais", color: "#FF9800", nivel: "Graduação" },
  { id: "MAT-1A", name: "Matemática - 1° Ano", duration: "1 ano", students: 450, disciplines: 12, shift: "Matutino", coordinator: "Prof. José Silva", area: "Ensino Médio", color: "#FF9800", nivel: "Ensino Médio" },
  { id: "MAT-2A", name: "Matemática - 2° Ano", duration: "1 ano", students: 420, disciplines: 12, shift: "Matutino", coordinator: "Prof. José Silva", area: "Ensino Médio", color: "#FF9800", nivel: "Ensino Médio" },
  { id: "MAT-3A", name: "Matemática - 3° Ano", duration: "1 ano", students: 380, disciplines: 12, shift: "Matutino", coordinator: "Prof. José Silva", area: "Ensino Médio", color: "#FF9800", nivel: "Ensino Médio" },
  { id: "PORT-1A", name: "Português - 1° Ano", duration: "1 ano", students: 480, disciplines: 12, shift: "Matutino", coordinator: "Profa. Paula Ferreira", area: "Ensino Médio", color: "#E91E63", nivel: "Ensino Médio" },
];

export const ADMIN_GRADES = [
  { id: "2024001", student: "Ana Silva", discipline: "Física I", course: "Engenharia Civil", n1: 8.5, n2: 9.0, n3: 8.7, avg: 8.7, status: "Aprovado", nivel: "Graduação" },
  { id: "2024005", student: "Carla Souza", discipline: "Cálculo I", course: "Engenharia Civil", n1: 9.0, n2: 9.2, n3: 8.8, avg: 9.0, status: "Aprovado", nivel: "Graduação" },
  { id: "2024007", student: "Rafael Lima", discipline: "Algoritmos", course: "Ciência da Computação", n1: 9.5, n2: 9.3, n3: 9.4, avg: 9.4, status: "Aprovado", nivel: "Graduação" },
  { id: "2024008", student: "Fernanda Costa", discipline: "Mecânica Quântica", course: "Física", n1: 8.0, n2: 8.5, n3: 8.3, avg: 8.3, status: "Aprovado", nivel: "Graduação" },
  { id: "2024002", student: "João Santos", discipline: "Anatomia I", course: "Medicina", n1: 9.0, n2: 9.5, n3: 9.1, avg: 9.2, status: "Aprovado", nivel: "Graduação" },
  { id: "2024003", student: "Maria Oliveira", discipline: "Direito Civil", course: "Direito", n1: 7.5, n2: 8.0, n3: 7.9, avg: 7.8, status: "Aprovado", nivel: "Graduação" },
  { id: "2024004", student: "Pedro Costa", discipline: "Gestão Empresarial", course: "Administração", n1: 8.0, n2: 8.5, n3: 8.4, avg: 8.3, status: "Aprovado", nivel: "Graduação" },
  { id: "2024006", student: "Lucas Ferreira", discipline: "Fisiologia", course: "Medicina", n1: 8.2, n2: 8.8, n3: 8.5, avg: 8.5, status: "Aprovado", nivel: "Graduação" },
  { id: "2024009", student: "Beatriz Silva", discipline: "Álgebra", course: "Matemática", n1: 8.8, n2: 9.0, n3: 8.9, avg: 8.9, status: "Aprovado", nivel: "Ensino Médio" },
  { id: "2024010", student: "Carlos Mendes", discipline: "Geometria", course: "Matemática", n1: 7.2, n2: 7.8, n3: 7.5, avg: 7.5, status: "Aprovado", nivel: "Ensino Médio" },
  { id: "2024011", student: "Diana Rocha", discipline: "Literatura", course: "Português", n1: 8.5, n2: 8.7, n3: 8.6, avg: 8.6, status: "Aprovado", nivel: "Ensino Médio" },
];

export const CALENDAR_EVENTS = [
  { id: "1", date: "2026-05-05", title: "Início das Aulas", description: "Início do semestre letivo 2026.1", type: "Academico" },
  { id: "2", date: "2026-05-12", title: "Prova de Cálculo I", description: "Primeira avaliação de Cálculo I", type: "Avaliacao" },
  { id: "3", date: "2026-05-15", title: "Entrega de Trabalhos", description: "Prazo final para entrega de trabalhos de Física", type: "Prazo" },
  { id: "4", date: "2026-05-20", title: "Semana de Engenharia", description: "Semana de palestras e workshops", type: "Evento" },
  { id: "5", date: "2026-05-28", title: "Avaliação de Medicina", description: "Prova de Anatomia II", type: "Avaliacao" },
  { id: "6", date: "2026-05-04", title: "Reunião Pedagógica", description: "Reunião com coordenadores", type: "Academico" },
];

export const CHART_DATA = {
  enrollments: [
    { month: "Jan", alunos: 1050 },
    { month: "Fev", alunos: 1080 },
    { month: "Mar", alunos: 1120 },
    { month: "Abr", alunos: 1190 },
    { month: "Mai", alunos: 1247 },
  ],
  performance: [
    { name: "Excelente", value: 35, color: "#00c853" },
    { name: "Bom", value: 40, color: "#2196F3" },
    { name: "Regular", value: 20, color: "#FF9800" },
    { name: "Insuficiente", value: 5, color: "#F44336" },
  ],
  courseStudents: [
    { course: "Engenharia", students: 320 },
    { course: "Medicina", students: 280 },
    { course: "Direito", students: 245 },
    { course: "Administração", students: 210 },
    { course: "Computação", students: 192 },
  ],
};

export const ACHIEVEMENTS = [
  { id: "a1", name: "Primeiro Passo", description: "Complete sua primeira atividade", icon: "🎯", unlocked: true },
  { id: "a2", name: "Estudioso", description: "Complete 10 atividades", icon: "📚", unlocked: true },
  { id: "a3", name: "Campeão", description: "Alcance o topo do ranking", icon: "🏆", unlocked: false },
  { id: "a4", name: "Mestre", description: "Complete uma disciplina inteira", icon: "🧙", unlocked: false },
];

export const MY_COURSES = [
  { id: "mat", name: "Matemática", progress: 65, icon: "📐" },
  { id: "hist", name: "História", progress: 45, icon: "📚" },
  { id: "cien", name: "Ciências", progress: 80, icon: "🔬" },
];

export const MISSIONS = [
  { id: "m1", title: "Resolva 2 exercícios", progress: 0, max: 10, xp: 50, icon: "🎯" },
  { id: "m2", title: "Entregar atividade de história", progress: 0, max: 10, xp: 75, icon: "⏰" },
];
