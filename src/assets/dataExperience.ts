export interface ExperienceItem {
  id: string;
  company: string;
  role: { es: string; en: string };
  period: { es: string; en: string };
  location: { es: string; en: string };
  current: boolean;
  achievements: { es: string[]; en: string[] };
  stack: string[];
}

export const dataExperience: ExperienceItem[] = [
  {
    id: "apex-systems",
    company: "Apex Systems",
    role: {
      es: "Sr. Consultant (UI React Developer)",
      en: "Sr. Consultant (UI React Developer)",
    },
    period: { es: "May 2025 – Presente", en: "May 2025 – Present" },
    location: { es: "Remoto (México)", en: "Remote (Mexico)" },
    current: true,
    achievements: {
      es: [
        "Desarrollo de features UI con React + TypeScript para dos portales B2B enterprise multi-marca (AEM + Adobe Commerce).",
        "Trabajo full-stack: AEM Java (Sling Models, OSGi, servlets), GraphQL vía Adobe API Mesh, módulos Magento B2B (PHP), microservicios Spring Boot.",
        "Integración de OAuth2/Azure AD, permisos basados en roles con motor de políticas OPA (Styra), catálogo/pricing CIF.",
        "Operación 100% en inglés bajo SCRUM con equipos distribuidos para cliente de EE.UU.",
      ],
      en: [
        "Developed UI features with React + TypeScript for two enterprise multi-brand B2B portals (AEM + Adobe Commerce).",
        "Full-stack work: AEM Java (Sling Models, OSGi, servlets), GraphQL via Adobe API Mesh, Magento B2B modules (PHP), Spring Boot microservices.",
        "OAuth2/Azure AD integration, role-based permissions with the OPA (Styra) policy engine, CIF catalog/pricing.",
        "100% English-speaking operation under SCRUM with distributed teams for a US-based client.",
      ],
    },
    stack: ["React", "TypeScript", "Node.js", "AEM", "Java", "GraphQL", "Spring Boot", "OAuth2/Azure AD", "OPA", "Docker", "Azure DevOps"],
  },
  {
    id: "marsystems",
    company: "MarSystems",
    role: { es: "Full-Stack Developer", en: "Full-Stack Developer" },
    period: { es: "Dic 2022 – Abr 2025", en: "Dec 2022 – Apr 2025" },
    location: { es: "CDMX", en: "Mexico City" },
    current: false,
    achievements: {
      es: [
        "Portal de registro de Miniso México (React.js + Node.js) con validaciones e integración a VTEX/Aptos.",
        "Plataforma de integración SAP HANA → Napse (POS) para Miniso Argentina: backend modular NestJS + consola Angular/Tailwind.",
        "Sincronización batch/async vía SOAP y RabbitMQ con jobs programados, auditoría y reconciliación de transacciones.",
        "Migración del frontend de La Comer de Angular 7 a 17, optimizando performance y seguridad.",
      ],
      en: [
        "Miniso Mexico registration portal (React.js + Node.js) with validations and VTEX/Aptos integration.",
        "SAP HANA → Napse (POS) integration platform for Miniso Argentina: modular NestJS backend + Angular/Tailwind console.",
        "Batch/async synchronization via SOAP and RabbitMQ with scheduled jobs, auditing and transaction reconciliation.",
        "Migrated La Comer's frontend from Angular 7 to 17, optimizing performance and security.",
      ],
    },
    stack: ["React", "Angular", "Node.js", "NestJS", "TypeORM", "SQL Server", "RabbitMQ", "MongoDB", "PostgreSQL", "AWS", "Azure", "GCP"],
  },
  {
    id: "kodemia",
    company: "Kodemia",
    role: { es: "Full-Stack Developer", en: "Full-Stack Developer" },
    period: { es: "Sep 2022 – Oct 2023", en: "Sep 2022 – Oct 2023" },
    location: { es: "CDMX", en: "Mexico City" },
    current: false,
    achievements: {
      es: [
        "Aplicación web de búsqueda de empleo IT con React.js, Node.js y Spring Boot.",
        "Diseño de interfaz para matching de vacantes con candidatos.",
        "APIs RESTful seguras y eficientes con Spring Boot/Java.",
      ],
      en: [
        "IT job search web application built with React.js, Node.js and Spring Boot.",
        "Interface design for matching job openings with candidates.",
        "Secure and efficient RESTful APIs with Spring Boot/Java.",
      ],
    },
    stack: ["React", "Node.js", "Spring Boot", "Java", "MongoDB", "PostgreSQL", "AWS", "Azure"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: { es: "Full-Stack Developer", en: "Full-Stack Developer" },
    period: { es: "Ene 2020 – Ago 2022", en: "Jan 2020 – Aug 2022" },
    location: { es: "CDMX", en: "Mexico City" },
    current: false,
    achievements: {
      es: [
        "Apps web y PWA a medida para clientes (Dental Las Palmas, Barbacoa Mena).",
        "Interfaces responsivas con React.js y Angular.",
        "APIs RESTful seguras con Node.js, Express.js, Java y Spring Boot; integración de pagos y reservas.",
      ],
      en: [
        "Custom web apps and PWAs for clients (Dental Las Palmas, Barbacoa Mena).",
        "Responsive interfaces with React.js and Angular.",
        "Secure RESTful APIs with Node.js, Express.js, Java and Spring Boot; payment and booking integrations.",
      ],
    },
    stack: ["React", "Angular", "Node.js", "Express.js", "Java", "Spring Boot", "MongoDB"],
  },
  {
    id: "dicari",
    company: "DICARI S.C. de R.L. de C.V.",
    role: { es: "Head of Systems", en: "Head of Systems" },
    period: { es: "Ene 2017 – Dic 2019", en: "Jan 2017 – Dec 2019" },
    location: { es: "CDMX", en: "Mexico City" },
    current: false,
    achievements: {
      es: [
        "Gestión de operaciones de TI e infraestructura organizacional.",
        "Planeación e implementación de políticas de TI, mejorando seguridad y eficiencia.",
        "Desarrollo de herramientas internas con Java y SQL; soporte técnico al sitio web (JS/TS).",
      ],
      en: [
        "Managed IT operations and organizational infrastructure.",
        "Planned and implemented IT policies, improving security and efficiency.",
        "Developed internal tools with Java and SQL; provided technical support for the website (JS/TS).",
      ],
    },
    stack: ["Java", "SQL", "JavaScript", "TypeScript", "Linux", "Bash"],
  },
];
