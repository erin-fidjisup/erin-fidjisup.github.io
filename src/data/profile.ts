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
  email: 'erinsupiot@yahoo.fr',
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
type Venture = {
  /** Project slugs (src/content/projects) linked from the section. */
  links: { label: string; slug: string }[];
  blocks: { icon: IconName; title: string; intro: string; points: { label: string; text: string }[] }[];
  conclusion: string;
};

export type ProfileContent = {
  meta: { title: string; description: string };
  jobTitle: string;
  hero: { pre: string; highlight: string; post: string; availability: string };
  about: { heading: string; lead: string; paragraphs: string[]; facts: Fact[] };
  counts: Count[];
  skills: Skill[];
  tools: string[];
  /** Product & business skills, shown under the technologies. */
  business: string[];
  testimonials: Testimonial[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  services: Service[];
  entrepreneurship: Venture;
  contact: { intro: string; location: string };
};

const tools = [
  'React', 'Vue.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Node.js', 'C# / .NET', 'EF Core', 'PHP', 'Python',
  'scikit-learn', 'Pandas', 'SQL Server', 'MySQL / MariaDB', 'PostgreSQL', 'MongoDB', 'Playwright', 'Azure DevOps',
  'AWS', 'Vercel', 'Docker', 'Nginx', 'Linux', 'Git', 'Scrum', 'Figma', 'Shopify', 'SEO',
];

export const content: Record<Lang, ProfileContent> = {
  fr: {
    meta: {
      title: 'Erin Supiot – Ingénieure full-stack & IA à Strasbourg | Portfolio',
      description:
        'Ingénieure CESI et diplômée de l’EM Strasbourg : développement full-stack (React, .NET, Python) et intégration de l’IA. Disponible en CDI ou en freelance.',
    },
    jobTitle: 'Ingénieure full-stack & IA',
    hero: {
      pre: 'Ingénieure ',
      highlight: 'full-stack & IA',
      post: ', spécialisée en solutions web et en intelligence artificielle',
      availability: 'Diplômée et disponible : en recherche de poste, ouverte aux missions freelance',
    },
    about: {
      heading: 'Ingénieure full-stack, passionnée d’IA',
      lead:
        'Ingénieure en informatique (CESI) et diplômée du Master Management et Administration des Entreprises de l’EM Strasbourg, j’allie expertise technique en développement web et vision stratégique de l’intégration de l’IA.',
      paragraphs: [
        'Développeuse full-stack, j’aime porter un projet de l’idée à la mise en ligne et j’accompagne les équipes en Agile / Scrum. Ma stack va du frontend (React, Vue.js) au backend (.NET, Python) jusqu’au DevOps (Azure, Docker). Je me suis formée en alternance chez Reboot Conseil, puis lors d’une mission de recherche en machine learning à la King Mongkut’s University of Technology North Bangkok (Thaïlande).',
        'J’intègre l’intelligence artificielle dans des solutions métier et j’ai cofondé Kinoko Travel, une agence de voyage digitale propulsée par l’IA, accompagnée par l’incubateur Pépite ETENA.',
        'Aujourd’hui auto-entrepreneuse, je crée aussi des identités de marque et des sites web pour des commerçants et indépendants alsaciens, et je recherche un poste de développeuse full-stack.',
      ],
      facts: [
        { label: 'Localisation', value: 'Strasbourg, Alsace' },
        { label: 'Diplômes', value: 'Ingénieure informatique (CESI) + Master MAE (EM Strasbourg)' },
        { label: 'Statut', value: 'Auto-entrepreneuse, disponible' },
        { label: 'Langues', value: 'Français, anglais (C1), allemand (B1)' },
      ],
    },
    counts: [
      { value: 5, label: 'Clients satisfaits', icon: 'emoji-smile' },
      { value: 20, label: 'Projets réalisés', icon: 'journal-richtext' },
      { value: 3500, label: 'Heures de code', icon: 'clock-history' },
      { value: 100, suffix: ' %', label: 'Motivation', icon: 'lightning-charge' },
    ],
    skills: [
      { label: 'Frontend', items: 'React, Vue.js, Astro, TypeScript, Tailwind CSS, HTML, CSS', level: 90 },
      { label: 'Backend', items: 'C# / .NET, Node.js, Python, PHP', level: 85 },
      { label: 'IA & data', items: 'Python, scikit-learn, Pandas, machine learning', level: 75 },
      { label: 'Gestion de projet', items: 'Scrum, Agile, Kanban, UML', level: 85 },
      { label: 'DevOps & cloud', items: 'Azure DevOps, Docker, Nginx, Linux, CI/CD', level: 75 },
      { label: 'Bases de données', items: 'SQL Server, MySQL, PostgreSQL, MongoDB', level: 85 },
    ],
    tools,
    business: ['Scrum Master', 'UI/UX design', 'Stratégie business', 'Étude de marché', 'Construction de MVP', 'Pitch', 'Communication'],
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
    ],
    experience: [
      {
        title: 'Développeuse full-stack indépendante',
        org: 'Auto-entrepreneuse',
        place: 'Strasbourg',
        period: '2025 – aujourd’hui',
        bullets: [
          'Identité de marque, site web et affiche publicitaire pour des commerçants du Bas-Rhin : une coiffeuse à domicile (S-MH’air) et un food truck (Un Truck Au Four)',
          'Identité visuelle et site Shopify d’un cabinet de kinésithérapie (PIA), avec prise de rendez-vous et contenus protégés',
          'Sites rapides et optimisés pour le référencement local avec Astro, React et Tailwind CSS',
          'Prise de rendez-vous et demandes de privatisation par WhatsApp ou SMS, sans serveur à maintenir',
          'Mise en ligne de bout en bout : hébergement Vercel, mentions légales et bandeau cookies',
        ],
      },
      {
        title: 'Cofondatrice & lead développeuse',
        org: 'Kinoko Travel (startup)',
        place: 'Strasbourg',
        period: 'Janv. 2025 – aujourd’hui',
        bullets: [
          'Développement d’une plateforme de voyage « tout-en-un » en React, propulsée par l’IA',
          'MVP et modèle économique validés au sein de l’incubateur Pépite ETENA',
          'Stratégie marketing (AIDA) et intégration d’API de réservation automatisées',
          'Conception et mise en ligne du site vitrine kinoko-travel.fr',
        ],
      },
      {
        title: 'Développeuse full-stack & intégration IA (alternance)',
        org: 'Reboot Conseil',
        place: 'Strasbourg',
        period: '2022 – 2025',
        bullets: [
          'Développement d’applications web complexes en React, .NET et TypeScript',
          'Intégration de l’IA de Google pour la génération d’images et le résumé de contenus',
          'Pipelines CI/CD sur Azure DevOps et déploiement sur VPS / Nginx',
          'Scrum Master : coordination des sprints et démonstrations techniques',
        ],
      },
      {
        title: 'Chercheuse R&D en IA (mobilité internationale)',
        org: 'King Mongkut’s University of Technology North Bangkok (KMUTNB)',
        place: 'Bangkok, Thaïlande',
        period: 'Juin – octobre 2024',
        bullets: [
          'Modèles de machine learning (Python, scikit-learn) prédisant la production d’azote d’un système de biogaz : +15 % de précision',
          'Tableau de bord d’analyse en temps réel avec la stack MERN',
          'Sélectionnée parmi les meilleurs participants du National Innovation Awards de Thaïlande',
        ],
      },
      {
        title: 'Stagiaire administratrice systèmes',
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
        title: 'Guest Experience Leader / hôtesse d’accueil (job étudiant)',
        org: 'McDonald’s',
        place: 'Geispolsheim',
        period: 'Sept. 2020 – févr. 2022',
        bullets: [
          'Gestion des stocks et coordination de l’équipe pendant les rushs',
          'Satisfaction client : organisation d’événements et communication avec les clients',
          'Participation active à la vie du restaurant et aux activités de cohésion d’équipe',
        ],
      },
    ],
    education: [
      {
        title: 'Diplôme d’ingénieur en informatique (grade de master)',
        org: 'CESI École d’ingénieurs',
        place: 'Strasbourg',
        period: '2020 – 2025',
        detail: 'Cycle en alternance, spécialisation architecture logicielle, big data et IA.',
      },
      {
        title: 'Master Management et Administration des Entreprises (MAE)',
        org: 'EM Strasbourg Business School',
        place: 'Strasbourg',
        period: '2024 – 2025',
        detail: 'Double diplôme : management et administration des entreprises.',
      },
      {
        title: 'Baccalauréat scientifique',
        org: 'Lycée Yourcenar',
        place: 'Erstein',
        period: '2020',
        detail: 'Obtenu avec mention, section européenne anglais.',
      },
    ],
    certifications: [
      { title: 'TOEIC Listening & Reading', detail: '900 points, niveau B2–C1', year: '2024' },
      { title: 'Cambridge English', detail: 'Niveau B1', year: '2018' },
      { title: 'Certificat d’allemand KMK', detail: 'Niveau B1', year: '2016' },
    ],
    services: [
      { icon: 'code-slash', title: 'Sites & applications web', text: 'Sites vitrines et applications web ou mobiles sur mesure en React, Astro, Vue.js, Node.js et .NET.' },
      { icon: 'robot', title: 'Solutions d’IA', text: 'Intégration de l’intelligence artificielle : chatbots, modèles prédictifs et génération de contenus automatisée.' },
      { icon: 'search', title: 'Audit de code & SEO', text: 'Revue des bonnes pratiques, performance et référencement naturel.' },
      { icon: 'kanban', title: 'Gestion de projet & formation', text: 'Pilotage Agile / Scrum pour livrer dans les délais, cours et coaching technique des équipes.' },
      { icon: 'palette', title: 'Identité visuelle & UI/UX', text: 'Identité de marque, maquettes UI/UX sur Figma et affiches publicitaires.' },
      { icon: 'cloud-arrow-up', title: 'Hébergement & déploiement', text: 'Mise en ligne et CI/CD sur Vercel, Azure DevOps, AWS ou VPS (Nginx, Docker, Linux).' },
    ],
    entrepreneurship: {
      links: [
        { label: 'Découvrir le projet Kinoko Travel', slug: 'kinoko-travel' },
        { label: 'Voir le site vitrine', slug: 'kinoko-travel-website' },
      ],
      blocks: [
        {
          icon: 'lightbulb',
          title: 'De l’idée au MVP : Kinoko Travel',
          intro:
            'Cofondatrice et cheffe de projet de Kinoko Travel, j’ai piloté le développement d’une plateforme innovante de planification de voyages, pour transformer un concept en produit viable.',
          points: [
            { label: 'Analyse stratégique', text: 'études de marché approfondies et analyse concurrentielle pour définir une proposition de valeur unique.' },
            { label: 'Stratégie commerciale', text: 'stratégie de commercialisation complète et orientations produit de la version bêta, pour viser l’adéquation au marché (product-market fit).' },
          ],
        },
        {
          icon: 'rocket-takeoff',
          title: 'Gestion technique et validation',
          intro: 'Au-delà de la vision stratégique, j’ai assuré la direction technique et la gestion opérationnelle du projet.',
          points: [
            { label: 'Développement du produit', text: 'conception et développement du MVP, avec plusieurs API externes intégrées pour automatiser la planification des voyages.' },
            { label: 'Communication & pitch', text: 'projet présenté et validé par l’incubateur Pépite ETENA Strasbourg.' },
          ],
        },
      ],
      conclusion:
        'Cette expérience a renforcé ma capacité à gérer des projets complexes de A à Z, à prendre des décisions stratégiques rapidement et à aligner les objectifs techniques sur les besoins business.',
    },
    contact: {
      intro:
        'Je recherche un poste de développeuse full-stack et reste ouverte aux missions en freelance. Parlons de votre projet ou de votre équipe !',
      location: 'Strasbourg, Alsace (France)',
    },
  },

  en: {
    meta: {
      title: 'Erin Supiot – Full-stack & AI Engineer in Strasbourg, France',
      description:
        'CESI engineer with a Master’s in Management from EM Strasbourg: full-stack development (React, .NET, Python) and AI integration. Open to full-time and freelance work.',
    },
    jobTitle: 'Full-stack & AI Engineer',
    hero: {
      pre: 'I’m a ',
      highlight: 'full-stack engineer',
      post: ' specialized in AI & web solutions',
      availability: 'Graduated and available: looking for a full-time role, open to freelance work',
    },
    about: {
      heading: 'Full-stack engineer & AI enthusiast',
      lead:
        'Computer science engineer (CESI) with a Master’s in Management (EM Strasbourg), I combine technical expertise in web development with a strategic vision of AI integration.',
      paragraphs: [
        'As a full-stack developer, I enjoy taking projects from concept to launch and I guide teams with Agile / Scrum. My stack spans frontend (React, Vue.js), backend (.NET, Python) and DevOps (Azure, Docker). I trained as a work-study student at Reboot Conseil, then joined a machine learning research project at King Mongkut’s University of Technology North Bangkok (Thailand).',
        'I integrate artificial intelligence into business solutions, and I co-founded Kinoko Travel, an AI-powered digital travel agency supported by the Pépite ETENA incubator.',
        'Now a freelancer, I also create brand identities and websites for local businesses in Alsace, and I am looking for a full-stack developer position.',
      ],
      facts: [
        { label: 'Location', value: 'Strasbourg, France' },
        { label: 'Degrees', value: 'Computer science engineering (CESI) + Master’s in Management (EM Strasbourg)' },
        { label: 'Status', value: 'Freelancer, available' },
        { label: 'Languages', value: 'French, English (C1), German (B1)' },
      ],
    },
    counts: [
      { value: 5, label: 'Happy clients', icon: 'emoji-smile' },
      { value: 20, label: 'Projects', icon: 'journal-richtext' },
      { value: 3500, label: 'Hours of coding', icon: 'clock-history' },
      { value: 100, suffix: '%', label: 'Motivation', icon: 'lightning-charge' },
    ],
    skills: [
      { label: 'Frontend', items: 'React, Vue.js, Astro, TypeScript, Tailwind CSS, HTML, CSS', level: 90 },
      { label: 'Backend', items: 'C# / .NET, Node.js, Python, PHP', level: 85 },
      { label: 'AI & data', items: 'Python, scikit-learn, Pandas, machine learning', level: 75 },
      { label: 'Project management', items: 'Scrum, Agile, Kanban, UML', level: 85 },
      { label: 'DevOps & cloud', items: 'Azure DevOps, Docker, Nginx, Linux, CI/CD', level: 75 },
      { label: 'Databases', items: 'SQL Server, MySQL, PostgreSQL, MongoDB', level: 85 },
    ],
    tools,
    business: ['Scrum Master', 'UI/UX design', 'Business strategy', 'Market analysis', 'MVP building', 'Pitching', 'Communication'],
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
    ],
    experience: [
      {
        title: 'Freelance full-stack developer',
        org: 'Self-employed',
        place: 'Strasbourg',
        period: '2025 – present',
        bullets: [
          'Brand identity, website and advertising poster for local businesses: a mobile hairdresser (S-MH’air) and a food truck (Un Truck Au Four)',
          'Visual identity and Shopify website for a physiotherapy practice (PIA), with appointment booking and protected content',
          'Fast websites optimized for local SEO, built with Astro, React and Tailwind CSS',
          'Booking and private event requests sent by WhatsApp or text message, with no server to maintain',
          'End-to-end launch: Vercel hosting, legal notice and cookie banner',
        ],
      },
      {
        title: 'Co-founder & lead developer',
        org: 'Kinoko Travel (startup)',
        place: 'Strasbourg',
        period: 'Jan 2025 – present',
        bullets: [
          'Developing an AI-powered “one-stop shop” travel platform with React',
          'Validated the MVP and business model within the Pépite ETENA incubator',
          'Implemented marketing strategies (AIDA) and automated booking APIs',
          'Designed and launched the kinoko-travel.fr showcase website',
        ],
      },
      {
        title: 'Full-stack developer & AI integration (work-study)',
        org: 'Reboot Conseil',
        place: 'Strasbourg',
        period: '2022 – 2025',
        bullets: [
          'Developed complex web applications with React, .NET and TypeScript',
          'Integrated Google AI for image generation and content summarization',
          'Managed CI/CD pipelines on Azure DevOps and deployed on VPS / Nginx',
          'Acted as Scrum Master to coordinate sprints and technical demos',
        ],
      },
      {
        title: 'R&D AI researcher (international mobility)',
        org: 'King Mongkut’s University of Technology North Bangkok (KMUTNB)',
        place: 'Bangkok, Thailand',
        period: 'June – October 2024',
        bullets: [
          'Developed machine learning models (Python, scikit-learn) to predict nitrogen production in a biogas system: +15% accuracy',
          'Built a real-time analytics dashboard with the MERN stack',
          'Selected as a top participant at the National Innovation Awards in Thailand',
        ],
      },
      {
        title: 'IT systems administrator intern',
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
        title: 'Guest Experience Leader / receptionist (student job)',
        org: 'McDonald’s',
        place: 'Geispolsheim',
        period: 'Sep 2020 – Feb 2022',
        bullets: [
          'Managed inventory and coordinated the team during high-volume rush hours',
          'Enhanced customer satisfaction by organizing events and facilitating communication',
          'Took an active part in restaurant operations and team-building activities',
        ],
      },
    ],
    education: [
      {
        title: 'Master’s degree in computer science engineering',
        org: 'CESI School of Engineering',
        place: 'Strasbourg',
        period: '2020 – 2025',
        detail: 'Work-study program, specialized in software architecture, big data and AI.',
      },
      {
        title: 'Master in Management (MAE)',
        org: 'EM Strasbourg Business School',
        place: 'Strasbourg',
        period: '2024 – 2025',
        detail: 'Dual degree: management and business administration.',
      },
      {
        title: 'High school diploma (science)',
        org: 'Lycée Yourcenar',
        place: 'Erstein',
        period: '2020',
        detail: 'With honors, European section (English).',
      },
    ],
    certifications: [
      { title: 'TOEIC Listening & Reading', detail: '900 points, B2–C1 level', year: '2024' },
      { title: 'Cambridge English', detail: 'B1 level', year: '2018' },
      { title: 'KMK German certificate', detail: 'B1 level', year: '2016' },
    ],
    services: [
      { icon: 'code-slash', title: 'Websites & web apps', text: 'Business websites and custom web or mobile applications in React, Astro, Vue.js, Node.js and .NET.' },
      { icon: 'robot', title: 'AI solutions', text: 'Integration of artificial intelligence: chatbots, predictive models and automated content generation.' },
      { icon: 'search', title: 'Code audit & SEO', text: 'Review of best practices, performance and search engine optimization.' },
      { icon: 'kanban', title: 'Project management & training', text: 'Agile / Scrum leadership for on-time delivery, technical courses and team coaching.' },
      { icon: 'palette', title: 'Visual identity & UI/UX', text: 'Brand identity, UI/UX mockups in Figma and advertising posters.' },
      { icon: 'cloud-arrow-up', title: 'Hosting & deployment', text: 'Going live and CI/CD on Vercel, Azure DevOps, AWS or a VPS (Nginx, Docker, Linux).' },
    ],
    entrepreneurship: {
      links: [
        { label: 'Discover the Kinoko Travel project', slug: 'kinoko-travel' },
        { label: 'See the showcase website', slug: 'kinoko-travel-website' },
      ],
      blocks: [
        {
          icon: 'lightbulb',
          title: 'From idea to MVP: Kinoko Travel',
          intro:
            'As co-founder and project lead of Kinoko Travel, I drove the development of an innovative trip planning platform, turning a concept into a viable product.',
          points: [
            { label: 'Strategic analysis', text: 'in-depth market research and competitive analysis to define a unique value proposition.' },
            { label: 'Go-to-market strategy', text: 'complete commercialization strategy and product direction for the beta version, aiming for product-market fit.' },
          ],
        },
        {
          icon: 'rocket-takeoff',
          title: 'Technical leadership and validation',
          intro: 'Beyond the strategic vision, I led the technical direction and the day-to-day management of the project.',
          points: [
            { label: 'Product development', text: 'design and development of the MVP, integrating several external APIs to automate trip planning.' },
            { label: 'Communication & pitching', text: 'project presented to and validated by the Pépite ETENA Strasbourg incubator.' },
          ],
        },
      ],
      conclusion:
        'This entrepreneurial experience strengthened my ability to run complex projects from start to finish, make quick strategic decisions and align technical goals with business needs.',
    },
    contact: {
      intro:
        'I am looking for a full-stack developer position and remain open to freelance missions. Let’s talk about your project or your team!',
      location: 'Strasbourg, Alsace (France)',
    },
  },
};
