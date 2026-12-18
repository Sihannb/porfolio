
export const data = {
  name: "Raheliarimanana Hasimbola Hyacinthe",

  shortName: "Hasimbola",

  title: {
    fr: "Développeur Full-Stack",
    en: "Full-Stack Developer",
  },

  subtitle: {
    fr: "React.js · Node.js · Laravel · PostgreSQL",
    en: "React.js · Node.js · Laravel · PostgreSQL",
  },

  about: {
    fr: "Je suis Hasimbola, développeur web Full-Stack junior, Licence Professionnelle en Développement Web à AKAMASOA, soutenance réalisée. Je crée des outils internes et des applications de gestion avec React.js, Node.js, Laravel et PostgreSQL. J'ai acquis une expérience professionnelle lors de mon stage de 3 mois à l'Institut National de la Statistique de Madagascar (INSTAT), où j'ai amélioré une application web existante et développé un tableau de bord interactif de visualisation de données. Je développe également MTEFoP Media, une plateforme Full-Stack de gestion multimédia avec React.js, Node.js, Express.js, PostgreSQL, Prisma et MinIO, ainsi qu'une application d'authentification avec React.js, Node.js et MongoDB. Ces expériences me donnent une vision complète du cycle de développement, du frontend à l'API et à la gestion des données.",

    en: "I am Hasimbola, a junior Full-Stack web developer, with a Professional Bachelor's degree in Web Development at AKAMASOA, where I have completed my thesis defense. I build internal tools and management applications using React.js, Node.js, Laravel and PostgreSQL. I gained professional experience during a three-month internship at the National Institute of Statistics of Madagascar (INSTAT), where I improved an existing web application and developed an interactive data visualization dashboard. I am also developing MTEFoP Media, a Full-Stack multimedia management platform using React.js, Node.js, Express.js, PostgreSQL, Prisma and MinIO, as well as an authentication application with React.js, Node.js and MongoDB. These experiences give me a comprehensive understanding of the development lifecycle, from frontend interfaces to APIs and data management.",
  },

  contact: {
    github: "https://github.com/Sihannb/",
    linkedin: "https://linkedin.com/in/hasimbola-hyacinthe",
    email: "hasimbola1706@gmail.com",
    phones: ["+261 38 315 45 52", "+261 33 624 74 16"],
  },

  skills: [
    {
      category: {
        fr: "Frontend",
        en: "Frontend",
      },

      items: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "HTML / CSS",
        "Bootstrap",
      ],

      highlight: true,
    },

    {
      category: {
        fr: "Backend",
        en: "Backend",
      },

      items: ["Node.js", "Express.js", "REST API", "Laravel", "PHP"],

      highlight: true,
    },

    {
      category: {
        fr: "Base de données",
        en: "Database",
      },

      items: ["MongoDB", "PostgreSQL", "MySQL"],

      highlight: true,
    },

    {
      category: {
        fr: "Outils & DevOps",
        en: "Tools & DevOps",
      },

      items: ["Git", "GitHub", "Docker", "Postman", "Prisma", "MinIO"],
    },
  ],

  experience: [
    {
      title: {
        fr: "Stagiaire Développeur Web Full-Stack",
        en: "Web Full-Stack Developer Intern",
      },

      company: {
        fr: "Institut National de la Statistique — Madagascar",
        en: "National Institute of Statistics — Madagascar",
      },

      date: {
        fr: "Mai 2025 – Août 2025 · 3 mois",
        en: "May 2025 – Aug 2025 · 3 months",
      },

      tasks: {
        fr: [
          "Contribution à l'amélioration et à l'optimisation d'une application web existante.",
          "Développement et intégration de nouvelles fonctionnalités selon les besoins métiers.",
          "Conception et amélioration d'interfaces web pour faciliter l'utilisation de l'application.",
          "Développement d'un tableau de bord interactif pour la visualisation et l'analyse des données statistiques.",
          "Mise en place de visualisations de données financières par région à l'échelle nationale.",
        ],

        en: [
          "Contributed to improving and optimizing an existing web application.",
          "Developed and integrated new features based on business requirements.",
          "Designed and improved web interfaces to enhance application usability.",
          "Developed an interactive dashboard for statistical data visualization and analysis.",
          "Implemented visualizations of financial data by region at the national level.",
        ],
      },

      tools: "Laravel, Bootstrap, jQuery, MySQL, Chart.js",
    },
  ],

  projects: [
    {
      image: "/mtefop_media.png",

      name: {
        fr: "MTEFoP Media — Plateforme de gestion multimédia",
        en: "MTEFoP Media — Multimedia Management Platform",
      },

      badge: {
        fr: "Projet de Fin d'Études · Licence Professionnelle",
        en: "Final Year Project · Professional Bachelor's Degree",
      },

      badgeType: "professional",

      description: {
        fr: "Plateforme Full-Stack conçue pour centraliser la gestion, le stockage et la diffusion de contenus multimédias. L'application repose sur une interface React.js, une API REST avec Node.js et Express.js, ainsi qu'une base PostgreSQL gérée avec Prisma.",

        en: "Full-Stack platform designed to centralize the management, storage and delivery of multimedia content. The application uses a React.js interface, a REST API built with Node.js and Express.js, and a PostgreSQL database managed with Prisma.",
      },

      tasks: {
        fr: [
          "Développement d'une interface d'administration moderne et responsive avec React.js et Tailwind CSS",
          "Développement d'une API REST avec Node.js et Express.js",
          "Conception et gestion des données avec PostgreSQL et Prisma",
          "Mise en place de la gestion des utilisateurs et des rôles",
          "Développement du processus de gestion et de validation des contenus multimédias",
          "Gestion du stockage des vidéos et ressources associées avec MinIO",
          "Conteneurisation de l'environnement de développement avec Docker",
        ],

        en: [
          "Developed a modern and responsive administration interface with React.js and Tailwind CSS",
          "Built a REST API with Node.js and Express.js",
          "Designed and managed data with PostgreSQL and Prisma",
          "Implemented user and role management",
          "Developed the multimedia content management and validation workflow",
          "Managed video and related resource storage with MinIO",
          "Containerized the development environment with Docker",
        ],
      },

      tags: [
        "React.js",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "MinIO",
      ],

      icon: "Film",
    },

    {
      image: "/instat.PNG",

      name: {
        fr: "Application de gestion et visualisation statistique",
        en: "Statistical Management & Visualization Application",
      },

      badge: {
        fr: "Stage — INSTAT Madagascar",
        en: "Internship — INSTAT Madagascar",
      },

      badgeType: "work",

      description: {
        fr: "Application web destinée à la gestion et à la visualisation de données statistiques nationales de Madagascar. Le projet m'a permis de contribuer à l'amélioration d'une application existante et au développement d'interfaces de visualisation des données.",

        en: "Web application designed to manage and visualize Madagascar's national statistical data. The project allowed me to contribute to improving an existing application and developing data visualization interfaces.",
      },

      tasks: {
        fr: [
          "Amélioration et optimisation d'une application web existante",
          "Refonte de l'interface utilisateur pour améliorer l'expérience",
          "Développement d'un tableau de bord interactif pour la visualisation des données",
          "Analyse et présentation des données financières par région",
          "Intégration de nouvelles fonctionnalités selon les besoins métiers",
        ],

        en: [
          "Improved and optimized an existing web application",
          "Redesigned the user interface to improve user experience",
          "Developed an interactive dashboard for data visualization",
          "Analyzed and presented financial data by region",
          "Integrated new features according to business requirements",
        ],
      },

      tags: ["Laravel", "Bootstrap", "jQuery", "MySQL", "Chart.js"],

      icon: "BarChart2",
    },

    {
      image: "/authentication.png",

      name: {
        fr: "Application d'authentification Full-Stack",
        en: "Full-Stack Authentication Application",
      },

      badge: {
        fr: "Projet personnel",
        en: "Personal project",
      },

      badgeType: "personal",

      description: {
        fr: "Application Full-Stack dédiée à l'authentification et à la gestion des utilisateurs. Ce projet m'a permis de mettre en pratique React.js côté frontend, Node.js et Express.js côté backend, ainsi que MongoDB pour la gestion des données.",

        en: "Full-Stack application focused on authentication and user management. This project allowed me to practice React.js on the frontend, Node.js and Express.js on the backend, and MongoDB for data management.",
      },

      tasks: {
        fr: [
          "Développement de l'interface d'authentification avec React.js",
          "Développement de l'API backend avec Node.js et Express.js",
          "Mise en place de la gestion des utilisateurs",
          "Connexion de l'application à MongoDB",
          "Implémentation du processus d'authentification",
          "Communication entre le frontend React.js et l'API REST",
        ],

        en: [
          "Developed the authentication interface with React.js",
          "Built the backend API with Node.js and Express.js",
          "Implemented user management",
          "Connected the application to MongoDB",
          "Implemented the user authentication process",
          "Connected the React.js frontend to the REST API",
        ],
      },

      tags: ["React.js", "Node.js", "Express.js", "MongoDB"],

      icon: "ShieldCheck",
    },

    {
      image: "/vrshopping.png",

      name: {
        fr: "Plateforme E-commerce Full-Stack",
        en: "Full-Stack E-commerce Platform",
      },

      badge: {
        fr: "Projet personnel · En cours",
        en: "Personal project · Ongoing",
      },

      badgeType: "personal",

      description: {
        fr: "Projet personnel de plateforme e-commerce visant à mettre en pratique le développement d'une application Full-Stack avec React.js côté frontend et Node.js / Express.js côté backend.",

        en: "Personal e-commerce platform project focused on practicing Full-Stack application development with React.js on the frontend and Node.js / Express.js on the backend.",
      },

      tasks: {
        fr: [
          "Développement d'une interface moderne et responsive avec React.js et Tailwind CSS",
          "Développement d'une API REST avec Node.js et Express.js",
          "Gestion des produits et des données métier",
          "Connexion entre le frontend, l'API backend et PostgreSQL",
          "Utilisation de Docker pour l'environnement de développement",
        ],

        en: [
          "Developed a modern and responsive interface with React.js and Tailwind CSS",
          "Built a REST API with Node.js and Express.js",
          "Managed products and business data",
          "Connected the frontend, backend API and PostgreSQL",
          "Used Docker for the development environment",
        ],
      },

      tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Docker"],

      icon: "ShoppingCart",
    },
  ],
};
