/**
 * Single source of truth for the CV content shown on the home page.
 * Edit this file to update your information: every page, the SEO tags and the
 * structured data (JSON-LD) are generated from it.
 *
 * Projects are not here: they live in src/content/projects/{fr,en}/*.md
 */
import type { Lang } from '../i18n/ui';
import type { IconName } from '../components/icons';

export const profile = {
  name: 'Erin Supiot',
  givenName: 'Erin',
  familyName: 'Supiot',
  email: 'erin.supiot@viacesi.fr',
  phone: { display: '+33 6 95 42 58 52', href: 'tel:+33695425852', schema: '+33695425852' },
  linkedin: 'https://www.linkedin.com/in/erin-supiot-08b87a23a/',
  github: 'https://github.com/erin-fidjisup',
  address: { locality: 'Strasbourg', region: 'Grand Est', country: 'FR' },
  /** Shows the "available" badge in the hero. */
  openToWork: true,
  languages: ['fr', 'en', 'de'],
} as const;

type Fact = { label: string; value: string };
type Count = { value: number; suffix?: string; label: string; icon: IconName };
type Skill = { label: string; items: string; level: number };
type Testimonial = { quote: string; name: string; role: string };
type Experience = { title: string; org: string; place: string; period: string; bullets: string[] };
type Education = { title: string; org: string; place: string; period: string; detail: string };
type Certification = { title: string; detail: string; year: string };
type Service = { icon: IconName; title: string; text: string };

export type ProfileContent = {
  meta: { title: string; description: string };
  jobTitle: string;
  hero: { pre: string; highlight: string; post: string; availability: string };
  about: { heading: string; lead: string; paragraphs: string[]; facts: Fact[] };
  counts: Count[];
  skills: Skill[];
  tools: string[];
  testimonials: Testimonial[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  services: Service[];
  contact: { intro: string; location: string };
};

const tools = [
  'React', 'Vue.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Node.js', 'C# / .NET', 'PHP', 'Python', 'scikit-learn',
  'MySQL / MariaDB', 'PostgreSQL', 'MSSQL', 'MongoDB', 'Sequelize', 'Azure DevOps', 'AWS',
  'Vercel', 'Docker', 'Nginx', 'Git', 'Scrum', 'Figma', 'SEO',
];

export const content: Record<Lang, ProfileContent> = {
  fr: {
    meta: {
      title: 'Erin Supiot – Développeuse full-stack à Strasbourg | Portfolio',
      description:
        'Ingénieure CESI, développeuse full-stack (React, Vue.js, Node.js, .NET) avec une expérience en machine learning. Disponible en CDI ou en freelance à Strasbourg.',
    },
    jobTitle: 'Ingénieure développeuse full-stack',
    hero: {
      pre: 'Ingénieure ',
      highlight: 'développeuse full-stack',
      post: ', spécialisée en applications web JavaScript et .NET',
      availability: 'Diplômée et disponible : en recherche de poste, ouverte aux missions freelance',
    },
    about: {
      heading: 'Développement web & machine learning',
      lead:
        'Ingénieure en informatique diplômée du CESI, je conçois des applications web de bout en bout : du cadrage et de la maquette jusqu’au déploiement, en passant par l’API, la base de données, l’UX et le SEO.',
      paragraphs: [
        'J’ai suivi mon cycle ingénieur en alternance comme consultante nouvelles technologies chez Reboot Conseil, puis effectué une mission de recherche en machine learning à la King Mongkut’s University of Technology North Bangkok (Thaïlande).',
        'Aujourd’hui auto-entrepreneuse, je crée des identités de marque et des sites web pour des commerçants et artisans alsaciens, et je recherche un poste de développeuse full-stack. J’aime analyser un besoin, le traduire en solution claire, puis la coder, la tester, l’auditer et la maintenir.',
      ],
      facts: [
        { label: 'Localisation', value: 'Strasbourg, Alsace' },
        { label: 'Diplôme', value: 'Ingénieure informatique (Bac+5)' },
        { label: 'Statut', value: 'Auto-entrepreneuse, disponible' },
        { label: 'Langues', value: 'Français, anglais (C1), allemand (B1)' },
      ],
    },
    counts: [
      { value: 5, label: 'Clients satisfaits', icon: 'emoji-smile' },
      { value: 20, label: 'Projets réalisés', icon: 'journal-richtext' },
      { value: 3498, label: 'Heures de formation', icon: 'clock-history' },
      { value: 100, suffix: ' %', label: 'Motivation', icon: 'lightning-charge' },
    ],
    skills: [
      { label: 'Frontend', items: 'React, Vue.js, Astro, TypeScript, JavaScript, Tailwind CSS, HTML, CSS', level: 90 },
      { label: 'Backend', items: 'Node.js, C# / .NET, PHP, TypeScript, C++', level: 80 },
      { label: 'Bases de données', items: 'MySQL, MariaDB, PostgreSQL, MSSQL, MongoDB', level: 85 },
      { label: 'Gestion de projet', items: 'Scrum, Kanban, UML, Git, Azure DevOps', level: 80 },
      { label: 'Systèmes', items: 'Linux / Unix, Windows Server, macOS, Windows', level: 75 },
      { label: 'Cloud & réseau', items: 'Azure, AWS, Docker, Nginx, GLPI, LAMP / XAMPP', level: 70 },
    ],
    tools,
    testimonials: [
      {
        quote:
          'Erin m’a constamment impressionné par sa pensée innovante, son éthique de travail et ses excellentes compétences techniques pendant son stage. Sa capacité à appliquer l’IA et le machine learning à l’optimisation des systèmes de biogaz a été remarquable, et elle a abordé chaque tâche avec engagement et précision. Son esprit collaboratif et sa communication proactive en ont fait un membre précieux de l’équipe.',
        name: 'Asst. Prof. Dr. Thana Chotchuangchatchavala',
        role: 'Directeur du Center of Sustainable Energy and Engineering Materials, KMUTNB',
      },
      {
        quote:
          'Nous apprécions sa personnalité pétillante et sa motivation à contribuer aux projets. Elle apporte ses connaissances et ses compétences à l’équipe de développement.',
        name: 'Pierre-Marie Courant',
        role: 'Directeur des ressources humaines, Reboot Conseil',
      },
      {
        quote:
          'Erin a fait preuve de caractère et sait ce qu’elle recherche dans une entreprise : « travail d’équipe, entraide et humain », des valeurs que nous transmettons au quotidien et que nous recherchons chez les personnes que nous recrutons. Erin sait s’intégrer et grandir au sein de l’équipe.',
        name: 'Ahmed Zahri',
        role: 'VP of Engineering',
      },
      {
        quote:
          'Erin est une personne consciencieuse et méticuleuse dans la réalisation de ses projets. Elle a l’esprit d’équipe : elle écoute, donne son avis et exprime son ressenti avec honnêteté. Elle partage volontiers ses connaissances avec ses collègues.',
        name: 'Justine Adler',
        role: 'Ingénieure en gestion de projets informatiques',
      },
      {
        quote:
          'Erin a l’esprit critique et développe ses idées avec diplomatie et discernement. Elle est honnête, partage sa vision dans le travail d’équipe et n’hésite pas à inviter les autres à exprimer leur avis.',
        name: 'Aurore Akkaza',
        role: 'Responsable qualité et sécurité',
      },
    ],
    experience: [
      {
        title: 'Développeuse full-stack indépendante',
        org: 'Auto-entrepreneuse',
        place: 'Strasbourg',
        period: '2025 – aujourd’hui',
        bullets: [
          'Identité de marque, site web et affiche publicitaire pour des commerçants du Bas-Rhin : une coiffeuse à domicile (S-MH’air) et un food truck (Un Truck Au Four)',
          'Sites rapides et optimisés pour le référencement local avec Astro, React et Tailwind CSS',
          'Prise de rendez-vous et demandes de privatisation par WhatsApp ou SMS, sans serveur à maintenir',
          'Mise en ligne de bout en bout : hébergement Vercel, mentions légales et bandeau cookies',
        ],
      },
      {
        title: 'Assistante de recherche – Machine learning',
        org: 'King Mongkut’s University of Technology North Bangkok (KMUTNB)',
        place: 'Bangkok, Thaïlande',
        period: 'Juin – octobre 2024',
        bullets: [
          'Modèles de machine learning pour prédire la production d’azote d’un système de biogaz (ST-500)',
          'Prétraitement et analyse de données en Python avec scikit-learn',
          'Tableau de bord de suivi en temps réel avec Node.js, React et MongoDB',
          'Présentation des résultats au 24e National Innovation Awards de Thaïlande',
        ],
      },
      {
        title: 'Consultante nouvelles technologies (alternance)',
        org: 'Reboot Conseil',
        place: 'Strasbourg',
        period: '2022 – 2025',
        bullets: [
          'Développement d’applications web en JavaScript (Vue.js, React, Node.js) et .NET',
          'Design digital et interactif',
          'Animation de réunions et d’échanges techniques en Scrum',
          'Démonstrations auprès des clients',
          'Amélioration du référencement naturel (SEO)',
          'Pilotage de projets, de la conception au déploiement',
        ],
      },
      {
        title: 'Stagiaire au service informatique',
        org: 'KS Groupe',
        place: 'Bischheim',
        period: 'Avril – août 2022',
        bullets: [
          'Mise en place du logiciel d’inventaire GLPI',
          'Renforcement de la sécurité avec LAPS',
          'Administration de VM Linux et de serveurs LAMP',
          'Gestion d’Azure AD et mise en place d’une architecture Active Directory',
          'Support et dépannage des utilisateurs et des postes',
        ],
      },
      {
        title: 'Hôtesse d’accueil',
        org: 'McDonald’s',
        place: 'Geispolsheim',
        period: 'Sept. 2020 – févr. 2022',
        bullets: [
          'Gestion des stocks et des équipes pendant les rushs',
          'Participation à la vie du restaurant (décoration, dégustations)',
          'Création d’événements et de services pour la satisfaction client',
        ],
      },
    ],
    education: [
      {
        title: 'Diplôme d’ingénieur en informatique (grade de master)',
        org: 'CESI École d’ingénieurs',
        place: 'Strasbourg',
        period: '2020 – 2025',
        detail: 'Cycle ingénieur en alternance, spécialité informatique.',
      },
      {
        title: 'Baccalauréat scientifique, section bilingue anglais',
        org: 'Lycée d’Erstein',
        place: 'Erstein',
        period: '2017 – 2020',
        detail: 'Sciences et mathématiques, obtenu avec mention.',
      },
    ],
    certifications: [
      { title: 'TOEIC Listening & Reading', detail: '900 points, niveau B2–C1', year: '2024' },
      { title: 'Cambridge English', detail: 'Niveau B1', year: '2018' },
      { title: 'Certificat d’allemand KMK', detail: 'Niveau B1', year: '2016' },
    ],
    services: [
      { icon: 'code-slash', title: 'Sites & applications web', text: 'Sites vitrines et applications sur mesure en React, Astro, Vue.js, Node.js et .NET.' },
      { icon: 'cpu', title: 'Data & machine learning', text: 'Modèles prédictifs et tableaux de bord de données en Python et scikit-learn.' },
      { icon: 'search', title: 'Audit de code & SEO', text: 'Revue des bonnes pratiques, performance et référencement naturel.' },
      { icon: 'kanban', title: 'Gestion de projet & formation', text: 'Animation des sprints Scrum, cadrage du besoin, cours et coaching technique.' },
      { icon: 'palette', title: 'Identité visuelle & design', text: 'Identité de marque, maquettes UI/UX et affiches publicitaires.' },
      { icon: 'cloud-arrow-up', title: 'Hébergement & déploiement', text: 'Mise en ligne sur Vercel, Azure, AWS ou VPS (Nginx, Docker, CI/CD).' },
    ],
    contact: {
      intro:
        'Je recherche un poste de développeuse full-stack et reste ouverte aux missions en freelance. Parlons de votre projet ou de votre équipe !',
      location: 'Strasbourg, Alsace (France)',
    },
  },

  en: {
    meta: {
      title: 'Erin Supiot – Full-stack Software Engineer in Strasbourg, France',
      description:
        'CESI engineer and full-stack developer (React, Vue.js, Node.js, .NET) with machine learning experience. Open to full-time roles and freelance missions.',
    },
    jobTitle: 'Full-stack Software Engineer',
    hero: {
      pre: 'I’m a ',
      highlight: 'full-stack software engineer',
      post: ' specialized in JavaScript and .NET web applications',
      availability: 'Graduated and available: looking for a full-time role, open to freelance work',
    },
    about: {
      heading: 'Web development & machine learning',
      lead:
        'Computer science engineer graduated from CESI, I build web applications end to end: from scoping and mockups to deployment, including the API, the database, UX and SEO.',
      paragraphs: [
        'I completed my engineering degree as a work-study student, working as a new technology consultant at Reboot Conseil, then joined a machine learning research project at King Mongkut’s University of Technology North Bangkok (Thailand).',
        'Now a freelancer, I create brand identities and websites for local businesses in Alsace, and I am looking for a full-stack developer position. I enjoy analysing a need, turning it into a clear solution, then coding, testing, auditing and maintaining it.',
      ],
      facts: [
        { label: 'Location', value: 'Strasbourg, France' },
        { label: 'Degree', value: 'Master’s in computer science engineering' },
        { label: 'Status', value: 'Freelancer, available' },
        { label: 'Languages', value: 'French, English (C1), German (B1)' },
      ],
    },
    counts: [
      { value: 5, label: 'Happy clients', icon: 'emoji-smile' },
      { value: 20, label: 'Projects', icon: 'journal-richtext' },
      { value: 3498, label: 'Hours of training', icon: 'clock-history' },
      { value: 100, suffix: '%', label: 'Motivation', icon: 'lightning-charge' },
    ],
    skills: [
      { label: 'Frontend', items: 'React, Vue.js, Astro, TypeScript, JavaScript, Tailwind CSS, HTML, CSS', level: 90 },
      { label: 'Backend', items: 'Node.js, C# / .NET, PHP, TypeScript, C++', level: 80 },
      { label: 'Databases', items: 'MySQL, MariaDB, PostgreSQL, MSSQL, MongoDB', level: 85 },
      { label: 'Project management', items: 'Scrum, Kanban, UML, Git, Azure DevOps', level: 80 },
      { label: 'Operating systems', items: 'Linux / Unix, Windows Server, macOS, Windows', level: 75 },
      { label: 'Cloud & networks', items: 'Azure, AWS, Docker, Nginx, GLPI, LAMP / XAMPP', level: 70 },
    ],
    tools,
    testimonials: [
      {
        quote:
          'Erin consistently impressed me with her innovative thinking, strong work ethic, and excellent technical skills during her internship. Her ability to apply AI and machine learning to optimize biogas systems was outstanding, and she approached each task with dedication and precision. Erin’s collaborative spirit and proactive communication made her a valuable team member, and I have no doubt she will continue to thrive in her future projects.',
        name: 'Asst. Prof. Dr. Thana Chotchuangchatchavala',
        role: 'Head of the Center of Sustainable Energy and Engineering Materials, KMUTNB',
      },
      {
        quote:
          'We appreciate her bubbly personality and her motivation to contribute to a project. She brings her knowledge and skills to the development team.',
        name: 'Pierre-Marie Courant',
        role: 'Director of Human Resources, Reboot Conseil',
      },
      {
        quote:
          'Erin has shown strength of character and knows what she is looking for in a company: “teamwork, mutual aid and human focus”, which are part of the values we transmit in our daily work but which we also look for in the people we recruit. Erin knows how to integrate and grow within the team.',
        name: 'Ahmed Zahri',
        role: 'VP of Engineering',
      },
      {
        quote:
          'Erin is a conscientious and meticulous person in her work to complete her various projects. She is a team player. She listens, speaks her mind and expresses her feelings honestly. She is always willing to share her knowledge with her colleagues.',
        name: 'Justine Adler',
        role: 'IT Project Management Engineer',
      },
      {
        quote:
          'Erin is a critical thinker and develops ideas with diplomacy and discernment. She is honest, shares her vision in teamwork and does not hesitate to bring others to the table to explore their opinions.',
        name: 'Aurore Akkaza',
        role: 'Quality and Safety Manager',
      },
    ],
    experience: [
      {
        title: 'Freelance full-stack developer',
        org: 'Self-employed',
        place: 'Strasbourg',
        period: '2025 – present',
        bullets: [
          'Brand identity, website and advertising poster for local businesses: a mobile hairdresser (S-MH’air) and a food truck (Un Truck Au Four)',
          'Fast websites optimized for local SEO, built with Astro, React and Tailwind CSS',
          'Booking and private event requests sent by WhatsApp or text message, with no server to maintain',
          'End-to-end launch: Vercel hosting, legal notice and cookie banner',
        ],
      },
      {
        title: 'Research assistant – Machine learning',
        org: 'King Mongkut’s University of Technology North Bangkok (KMUTNB)',
        place: 'Bangkok, Thailand',
        period: 'June – October 2024',
        bullets: [
          'Developed machine learning models to predict nitrogen production in a biogas system (ST-500)',
          'Implemented data preprocessing and analysis in Python with scikit-learn',
          'Built a real-time monitoring dashboard with Node.js, React and MongoDB',
          'Presented the findings at the 24th National Innovation Awards in Thailand',
        ],
      },
      {
        title: 'New technology consultant (work-study)',
        org: 'Reboot Conseil',
        place: 'Strasbourg',
        period: '2022 – 2025',
        bullets: [
          'Developed web applications in JavaScript (Vue.js, React, Node.js) and .NET',
          'Digital and interactive design',
          'Led meetings and technical discussions using Scrum',
          'Ran product demonstrations for clients',
          'Improved search engine optimization (SEO)',
          'Managed projects from design to deployment',
        ],
      },
      {
        title: 'IT department intern',
        org: 'KS Groupe',
        place: 'Bischheim',
        period: 'April – August 2022',
        bullets: [
          'Deployed the GLPI inventory software',
          'Improved security with LAPS',
          'Administered Linux VMs and LAMP servers',
          'Managed Azure AD and implemented an Active Directory architecture',
          'Troubleshot user and workstation issues',
        ],
      },
      {
        title: 'Front-of-house host',
        org: 'McDonald’s',
        place: 'Geispolsheim',
        period: 'Sep 2020 – Feb 2022',
        bullets: [
          'Managed stock and teams during rush hours',
          'Took an active part in restaurant life (decoration, tastings)',
          'Created events and services to improve customer satisfaction',
        ],
      },
    ],
    education: [
      {
        title: 'Master’s degree in computer science engineering',
        org: 'CESI School of Engineering',
        place: 'Strasbourg',
        period: '2020 – 2025',
        detail: 'Work-study engineering program, computer science major.',
      },
      {
        title: 'High school diploma (science), bilingual English section',
        org: 'Erstein high school',
        place: 'Erstein',
        period: '2017 – 2020',
        detail: 'Science and mathematics, with honors.',
      },
    ],
    certifications: [
      { title: 'TOEIC Listening & Reading', detail: '900 points, B2–C1 level', year: '2024' },
      { title: 'Cambridge English', detail: 'B1 level', year: '2018' },
      { title: 'KMK German certificate', detail: 'B1 level', year: '2016' },
    ],
    services: [
      { icon: 'code-slash', title: 'Websites & web apps', text: 'Business websites and custom applications in React, Astro, Vue.js, Node.js and .NET.' },
      { icon: 'cpu', title: 'Data & machine learning', text: 'Predictive models and data dashboards with Python and scikit-learn.' },
      { icon: 'search', title: 'Code audit & SEO', text: 'Review of best practices, performance and search engine optimization.' },
      { icon: 'kanban', title: 'Project management & training', text: 'Scrum sprints, requirement scoping, technical courses and coaching.' },
      { icon: 'palette', title: 'Visual identity & design', text: 'Brand identity, UI/UX mockups and advertising posters.' },
      { icon: 'cloud-arrow-up', title: 'Hosting & deployment', text: 'Going live on Vercel, Azure, AWS or a VPS (Nginx, Docker, CI/CD).' },
    ],
    contact: {
      intro:
        'I am looking for a full-stack developer position and remain open to freelance missions. Let’s talk about your project or your team!',
      location: 'Strasbourg, Alsace (France)',
    },
  },
};
