// Edita aquí tus datos: todo el contenido del portfolio sale de este archivo.
export const ME = {
  name: "Pablo Manuel Mota García",
  handle: "pablo-dev",
  role: "Desarrollador web",
  email: "pablomotaa2005@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/paablomotaa" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pablo-mota-malaga" },
  ],
};

export const STUDIES = [
  { t: "Desarrollo de Aplicaciones Web (DAW)", s: "IES Belén, Málaga", now: true },
  { t: "Inteligencia Artificial y Big Data Analytics", s: "Formación especializada" },
  { t: "Desarrollo de Aplicaciones Multiplataforma (DAM)", s: "Grado Superior" },
  { t: "Sistemas Microinformáticos y Redes (SMR)", s: "Grado Medio" },
];

// Las tecnologías con "learning" se muestran como "ampliando".
export const STACK = [
  { g: "Lenguajes", c: "#ff2e88", items: ["Java", "JavaScript", "Python", "SQL", "Kotlin"], learning: ["Java"] },
  { g: "Web", c: "#2ee6ff", items: ["React", "Next.js", "Spring Boot", "Servlets y JSP", "Tailwind CSS"], learning: ["React", "Next.js", "Spring Boot"] },
  { g: "Datos e IA", c: "#8b5cff", items: ["SQL", "MySQL", "Big Data Analytics", "Inteligencia artificial", "Odoo"], learning: [] },
  { g: "Sistemas", c: "#ffb020", items: ["Active Directory", "Citrix", "Gestión de incidencias", "Hardware"], learning: [] },
];

export const JOBS = [
  {
    t: "Prácticas de desarrollo con Odoo y Python",
    d: ["Creación de módulos a medida en Odoo con Python.", "Integración de Odoo con Moodle.", "Mejoras de experiencia de usuario en las pantallas del sistema."],
  },
  {
    t: "Soporte técnico informático",
    d: ["Gestión de incidencias de usuarios.", "Administración de usuarios y permisos en Active Directory.", "Soporte remoto mediante Citrix.", "Mantenimiento de hardware."],
  },
];

export const PROJECTS = [
  { t: "Tienda digital", d: "Tienda con parte pública y panel de administración con CRUD, inicio de sesión y carrito guardado en la sesión.", tags: ["Java", "Servlets", "JSP", "Tomcat", "MySQL"], href: "#" },
  { t: "Módulo Odoo con Moodle", d: "Módulo de Odoo que se integra con Moodle, desarrollado durante las prácticas.", tags: ["Python", "Odoo", "Moodle"], href: "#" },
  { t: "Este portfolio", d: "Escena 3D que reacciona al cursor y al scroll, sobre una interfaz cyberpunk minimalista.", tags: ["Next.js", "React Three Fiber", "GSAP", "Motion"], href: "#" },
];
