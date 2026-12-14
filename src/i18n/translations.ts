export type Language = "es" | "en";

export interface Translation {
  nav: {
    experience: string;
    solution: string;
    projects: string;
    certifications: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaProjects: string;
    ctaContact: string;
    downloadCv: string;
  };
  experience: {
    title: string;
    subtitle: string;
  };
  projects: {
    header: string;
    title: string;
  };
  certifications: {
    header: string;
    title: string;
  };
  solution: {
    header: string;
    title: string;
  };
  card: {
    readMore: string;
    viewMore: string;
    code: string;
    backend: string;
    close: string;
  };
  contact: {
    title: string;
    email: string;
    emailPlaceholder: string;
    comments: string;
    commentsHelp: string;
    send: string;
  };
  footer: {
    role: string;
    builtWith: string;
  };
}

export const translations: Record<Language, Translation> = {
  es: {
    nav: {
      experience: "Experiencia",
      solution: "Resolución de Problemas",
      projects: "Proyectos",
      certifications: "Certificaciones",
    },
    hero: {
      badge: "Disponible para proyectos remotos",
      title: "Full-Stack Developer",
      subtitle:
        "9+ años construyendo portales B2B enterprise, APIs e integraciones complejas con React, Next.js, Node.js, Java/Spring Boot y arquitecturas cloud (AWS/Azure).",
      ctaProjects: "Ver Proyectos",
      ctaContact: "Contactar",
      downloadCv: "Descargar CV",
    },
    experience: {
      title: "Experiencia Profesional",
      subtitle:
        "Más de 9 años de trayectoria construyendo aplicaciones web, APIs e integraciones empresariales en equipos distribuidos.",
    },
    projects: {
      header:
        "Como desarrollador full-stack, he trabajado en proyectos de forma independiente y en equipo, usando Git y GitHub para colaborar con equipos distribuidos geográficamente.",
      title: "Proyectos",
    },
    certifications: {
      header:
        "Formación continua en React.js, Node.js, Next.js, AWS y metodologías ágiles, con disponibilidad para colaborar de forma remota con equipos nacionales e internacionales.",
      title: "Certificaciones",
    },
    solution: {
      header:
        "Resolución de problemas algorítmicos y estructuras de datos en JavaScript: HackerRank, Project Euler y retos de código, aplicando buenas prácticas y código limpio.",
      title: "Resolución de Problemas",
    },
    card: {
      readMore: "Leer más",
      viewMore: "Ver más",
      code: "Código",
      backend: "Backend",
      close: "Cerrar",
    },
    contact: {
      title: "Contáctame",
      email: "Email",
      emailPlaceholder: "tu@email.com",
      comments: "Comentarios",
      commentsHelp: "Escribe un par de comentarios.",
      send: "Enviar",
    },
    footer: {
      role: "Full-Stack Developer",
      builtWith: "Construido con Next.js & Tailwind CSS",
    },
  },
  en: {
    nav: {
      experience: "Experience",
      solution: "Problem Solving",
      projects: "Projects",
      certifications: "Certifications",
    },
    hero: {
      badge: "Available for remote projects",
      title: "Full-Stack Developer",
      subtitle:
        "9+ years building enterprise B2B portals, APIs and complex integrations with React, Next.js, Node.js, Java/Spring Boot and cloud architectures (AWS/Azure).",
      ctaProjects: "View Projects",
      ctaContact: "Contact Me",
      downloadCv: "Download CV",
    },
    experience: {
      title: "Professional Experience",
      subtitle:
        "9+ years building web applications, APIs and enterprise integrations with distributed teams.",
    },
    projects: {
      header:
        "As a full-stack developer, I've worked on projects both independently and in teams, using Git and GitHub to collaborate with geographically distributed teams.",
      title: "Projects",
    },
    certifications: {
      header:
        "Continuous training in React.js, Node.js, Next.js, AWS and agile methodologies, available to collaborate remotely with national and international teams.",
      title: "Certifications",
    },
    solution: {
      header:
        "Algorithmic problem solving and data structures in JavaScript: HackerRank, Project Euler and coding challenges, applying best practices and clean code.",
      title: "Problem Solving",
    },
    card: {
      readMore: "Read more",
      viewMore: "View more",
      code: "Code",
      backend: "Backend",
      close: "Close",
    },
    contact: {
      title: "Contact Me",
      email: "Email",
      emailPlaceholder: "you@email.com",
      comments: "Comments",
      commentsHelp: "Write a couple of comments.",
      send: "Send",
    },
    footer: {
      role: "Full-Stack Developer",
      builtWith: "Built with Next.js & Tailwind CSS",
    },
  },
} as const;
