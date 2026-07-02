export const data = { 
  name: "Raheliarimanana Hasimbola Hyacinthe",
  shortName: "Hasimbola",
  title: {
    fr: "Développeur Full-Stack",
    en: "Full-Stack Developer",
  },
  subtitle: {
    fr: "Étudiant passionné · Madagascar",
    en: "Passionate student · Madagascar",
  },
  about: {
    fr: "Je suis Hasimbola, développeur web full-stack en formation. J'ai acquis une expérience concrète lors de mon stage de 3 mois à l'Institut National de la Statistique de Madagascar, où j'ai contribué à des projets réels de visualisation de données. En parallèle, je développe une plateforme e-commerce full-stack qui reflète ma maîtrise des technologies modernes.",
    en: "I'm Hasimbola, a full-stack web developer in training. I gained hands-on experience during a 3-month internship at the National Institute of Statistics of Madagascar. I'm also building a full-stack e-commerce platform that showcases my skills with modern technologies.",
  },
  contact: {
    github: "https://github.com/Sihannb/",
    email: "hasimbola1706@gmail.com",
    phones: ["+261 038 315 45 52", "+261 033 624 74 16"],
  },
  skills: [
    {
      category: { fr: "Frontend", en: "Frontend" },
      items: ["React.js", "Tailwind CSS", "Bootstrap", "HTML / CSS", "JavaScript"],
      highlight: true,
    },
    {
      category: { fr: "Backend", en: "Backend" },
      items: ["Laravel", "Express.js", "Node.js", "Java"],
      highlight: true,
    },
    {
      category: { fr: "Base de données", en: "Database" },
      items: ["MySQL", "PostgreSQL", "MongoDB"],
    },
    {
      category: { fr: "Outils", en: "Tools" },
      items: ["Git", "GitHub", "Docker", "n8n", "Ollama", "Redis"],
    },
  ],
  experience: [
    {
      title: { fr: "Stagiaire Développeur Full-Stack", en: "Full-Stack Developer Intern" },
      company: { fr: "Institut National de la Statistique — Madagascar", en: "National Institute of Statistics — Madagascar" },
      date: { fr: "Mai 2025 – Août 2025 · 3 mois", en: "May 2025 – Aug 2025 · 3 months" },

      tasks: {
        fr: [
          "Contribution à l'amélioration d'une application web existante",
          "Refonte de l'interface utilisateur pour une meilleure expérience",
          "Développement d'un tableau de bord interactif pour la visualisation des données statistiques",
          "Affichage et analyse des données financières par région à l'échelle nationale",
          "Intégration de nouvelles fonctionnalités selon les besoins métiers",
        ],
        en: [
          "Contributed to improving an existing web application",
          "Redesigned the user interface for a better experience",
          "Developed an interactive dashboard for statistical data visualization",
          "Displayed and analyzed financial data by region at national scale",
          "Integrated new features based on business requirements",
        ],
      },
      tools: "Laravel, CSS, Bootstrap, jQuery, MySQL, Chart.js",
    }
  ],
  projects: [
    {
      image: "/instat.PNG",
      name: { fr: "Tableau de bord statistique", en: "Statistical Dashboard" },
      badge: { fr: "Stage — INSTAT Madagascar", en: "Internship — INSTAT Madagascar" },
      badgeType: "work",
      description: {
        fr: "Application web de visualisation interactive des données statistiques nationales de Madagascar. Refonte complète de l'UI et intégration de graphiques dynamiques par région.",
        en: "Web application for interactive visualization of Madagascar's national statistical data. Full UI redesign and dynamic charts integration by region.",
      },
      tasks: {
        fr: ["Refonte UI pour améliorer l'expérience utilisateur", "Visualisation interactive des données statistiques nationales", "Analyse des données financières par région"],
        en: ["UI redesign for improved user experience", "Interactive visualization of national statistical data", "Financial data analysis by region"],
      },
      tags: ["Laravel", "Bootstrap", "jQuery", "MySQL", "Chart.js"],
      icon: "BarChart2",
    },
    {
      image: "/vrshopping.png",
      name: { fr: "Plateforme E-commerce High-Tech", en: "High-Tech E-commerce Platform" },
      badge: { fr: "Projet personnel · En cours", en: "Personal project · Ongoing" },
      badgeType: "personal",
      description: {
        fr: "Plateforme de vente en ligne dédiée aux produits high-tech avec une API REST complète, gestion des stocks, commandes et utilisateurs.",
        en: "Online store for high-tech products with a complete REST API, inventory management, orders and user management.",
      },
      tasks: {
        fr: ["Interface moderne et responsive avec React.js et Tailwind", "API REST avec Express.js pour produits, commandes et utilisateurs", "Gestion des données avec PostgreSQL", "Automatisation avec n8n, Docker, Ollama, Redis"],
        en: ["Modern responsive UI with React.js and Tailwind CSS", "REST API with Express.js for products, orders and users", "Data management with PostgreSQL", "Automation with n8n, Docker, Ollama, Redis"],
      },
      tags: ["React.js", "Express.js", "PostgreSQL", "Docker", "n8n", "Redis"],
      icon: "ShoppingCart",
    },
  ],

  appName: {
    fr: "Application Carte Statistique",
    en: "Statistical Card Application"
  },

  image: "/images/instat.png",

  github: "https://github.com/toncompte/projet",

  demo: "https://demo.com",

  badgeType: "professional",
};