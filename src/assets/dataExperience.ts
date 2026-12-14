export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  achievements: string[];
  stack: string[];
}

export const dataExperience: ExperienceItem[] = [
  {
    id: "apex-systems",
    company: "Apex Systems",
    role: "Sr. Consultant (UI React Developer)",
    period: "May 2025 – Presente",
    location: "Remoto (México)",
    current: true,
    achievements: [
      "Desarrollo de features UI con React + TypeScript para dos portales B2B enterprise multi-marca (AEM + Adobe Commerce).",
      "Trabajo full-stack: AEM Java (Sling Models, OSGi, servlets), GraphQL vía Adobe API Mesh, módulos Magento B2B (PHP), microservicios Spring Boot.",
      "Integración de OAuth2/Azure AD, permisos basados en roles con motor de políticas OPA (Styra), catálogo/pricing CIF.",
      "Operación 100% en inglés bajo SCRUM con equipos distribuidos para cliente de EE.UU.",
    ],
    stack: ["React", "TypeScript", "Node.js", "AEM", "Java", "GraphQL", "Spring Boot", "OAuth2/Azure AD", "OPA", "Docker", "Azure DevOps"],
  },
  {
    id: "marsystems",
    company: "MarSystems",
    role: "Full-Stack Developer",
    period: "Dic 2022 – Abr 2025",
    location: "CDMX",
    current: false,
    achievements: [
      "Portal de registro de Miniso México (React.js + Node.js) con validaciones e integración a VTEX/Aptos.",
      "Plataforma de integración SAP HANA → Napse (POS) para Miniso Argentina: backend modular NestJS + consola Angular/Tailwind.",
      "Sincronización batch/async vía SOAP y RabbitMQ con jobs programados, auditoría y reconciliación de transacciones.",
      "Migración del frontend de La Comer de Angular 7 a 17, optimizando performance y seguridad.",
    ],
    stack: ["React", "Angular", "Node.js", "NestJS", "TypeORM", "SQL Server", "RabbitMQ", "MongoDB", "PostgreSQL", "AWS", "Azure", "GCP"],
  },
  {
    id: "kodemia",
    company: "Kodemia",
    role: "Full-Stack Developer",
    period: "Sep 2022 – Oct 2023",
    location: "CDMX",
    current: false,
    achievements: [
      "Aplicación web de búsqueda de empleo IT con React.js, Node.js y Spring Boot.",
      "Diseño de interfaz para matching de vacantes con candidatos.",
      "APIs RESTful seguras y eficientes con Spring Boot/Java.",
    ],
    stack: ["React", "Node.js", "Spring Boot", "Java", "MongoDB", "PostgreSQL", "AWS", "Azure"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Ene 2020 – Ago 2022",
    location: "CDMX",
    current: false,
    achievements: [
      "Apps web y PWA a medida para clientes (Dental Las Palmas, Barbacoa Mena).",
      "Interfaces responsivas con React.js y Angular.",
      "APIs RESTful seguras con Node.js, Express.js, Java y Spring Boot; integración de pagos y reservas.",
    ],
    stack: ["React", "Angular", "Node.js", "Express.js", "Java", "Spring Boot", "MongoDB"],
  },
  {
    id: "dicari",
    company: "DICARI S.C. de R.L. de C.V.",
    role: "Head of Systems",
    period: "Ene 2017 – Dic 2019",
    location: "CDMX",
    current: false,
    achievements: [
      "Gestión de operaciones de TI e infraestructura organizacional.",
      "Planeación e implementación de políticas de TI, mejorando seguridad y eficiencia.",
      "Desarrollo de herramientas internas con Java y SQL; soporte técnico al sitio web (JS/TS).",
    ],
    stack: ["Java", "SQL", "JavaScript", "TypeScript", "Linux", "Bash"],
  },
];
