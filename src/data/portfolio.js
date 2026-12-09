export const ME = {
  name: "Pablo Manuel Mota García",
  handle: "pablo-dev",
  role: "Desarrollador web",
  photo: "/foto.jpg", // pon tu foto en public/foto.jpg
  email: "pablomotaa2005@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/paablomotaa" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pablo-mota-malaga" },
  ],
};

export const STUDIES = [
  {
    t: "Desarrollo de Aplicaciones Web (DAW)",
    s: "IES Belén · Málaga",
    now: true
  },
  {
    t: "Inteligencia Artificial y Big Data Analytics",
    s: "ESEID Business AI School · Formación especializada"
  },
  {
    t: "Desarrollo de Aplicaciones Multiplataforma (DAM)",
    s: "IES Portada Alta · Grado Superior"
  },
  {
    t: "42 Málaga · Programación en C y Python",
    s: "Formación en programación"
  },
  {
    t: "Sistemas Microinformáticos y Redes (SMR)",
    s: "IES Ciudad Jardín · Grado Medio"
  }
];

export const STACK = [
  {
    g: "Lenguajes",
    c: "#ff2e88",
    items: ["Java", "JavaScript", "Python", "SQL", "Kotlin", "Dart"],
    learning: ["Java", "JavaScript"]
  },
  {
    g: "Web y desarrollo",
    c: "#2ee6ff",
    items: [
      "React",
      "Next.js",
      "Spring Boot",
      "Servlets y JSP",
      "Tailwind CSS",
      "REST API",
      "JSON",
      "Maven",
      "Postman"
    ],
    learning: ["React", "Next.js", "Spring Boot"]
  },
  {
    g: "Datos e IA",
    c: "#8b5cff",
    items: [
      "MySQL",
      "MongoDB",
      "Power BI",
      "Big Data Analytics",
      "Prompt Engineering",
      "Odoo"
    ],
    learning: []
  },
  {
    g: "Sistemas y DevOps",
    c: "#ffb020",
    items: [
      "Active Directory",
      "Citrix",
      "Gestión de incidencias",
      "Hardware",
      "Docker",
      "Linux",
      "Git",
      "GitHub",
      "GitHub Actions"
    ],
    learning: []
  }
];
export const JOBS = [
  {
    t: "Prácticas de desarrollo con Odoo y Python - URUFIT",
    d: ["Creación de módulos a medida en Odoo con Python.", "Integración de Odoo con Moodle.", "Mejoras de experiencia de usuario en las pantallas del sistema."],
  },
  {
    t: "Soporte técnico informático - CEMOSA",
    d: ["Gestión de incidencias de usuarios.", "Administración de usuarios y permisos en Active Directory.", "Soporte remoto mediante Citrix.", "Mantenimiento de hardware."],
  },
];

export const PROJECTS = [
  { t: "NEXUS (ON WORK)", d: "Plataforma de worldbuilding asistida por IA para escritores. Permite construir universos ficticios, gestionar personajes, localizaciones, facciones y cronologías mediante una arquitectura modular e integración con modelos de IA.",
  tags: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini", "Docker"], href: "https://github.com/paablomotaa/nexus" },
  { t: "Tienda digital", d: "Tienda con parte pública y panel de administración con CRUD, inicio de sesión y carrito guardado en la sesión.", tags: ["Java", "Servlets", "JSP", "Tomcat", "MySQL"], href: "https://github.com/paablomotaa/tiendaDigital" },
  { t: "Pulse (TFG)", d: "Red social de deportes, con registro de pasos, misiones y dieta personalizada con IA", tags: ["Kotlin", "Jetpack Compose", "Android"], href: "https://github.com/paablomotaa/Pulse" },
  { t: "Este portfolio", d: "Escena 3D que reacciona al cursor y al scroll, sobre una interfaz cyberpunk minimalista.", tags: ["Next.js", "React Three Fiber", "GSAP", "Motion"], href: "https://github.com/paablomotaa/mi-portfolio" },
];
