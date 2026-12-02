// ✏️ EDITA ESTE ARCHIVO: aquí está todo el contenido de tu portafolio, en español e inglés.
// Cambia los textos y guarda; el sitio se actualiza solo.

export type Lang = "es" | "en";
export type Category = "ai" | "networks" | "software" | "theory";

// ───────────── DATOS PERSONALES (iguales en ambos idiomas) ─────────────
export const profile = {
  name: "Montserrat Belén Muñoz Aguirre",
  initials: "MM",
  alias: "imontsedempsey",
  email: "montse.munoz.aguirre@gmail.com",
  location: "Santiago, Chile",
  // Foto: guárdala en la carpeta public/ (por ejemplo public/foto.jpg) y escribe "/foto.jpg".
  // Si lo dejas vacío, se muestran tus iniciales.
  photo: "/foto.jpg",
  // CV: los PDF están en la carpeta public/. Si cambias uno, reemplaza el archivo con el mismo nombre.
  // Deja "" para mostrar "CV disponible pronto".
  cv: { es: "/CV_Montserrat_Munoz_ES.pdf", en: "/CV_Montserrat_Munoz_EN.pdf" },
  links: {
    github: "https://github.com/imontsedempsey",
    linkedin: "https://www.linkedin.com/in/montserrat-b-munoz/",
  },
};

// ───────────── HABILIDADES ─────────────
const same = (a: string[]) => ({ es: a, en: a });

export const skills = [
  {
    id: "code",
    name: { es: "Programación y datos", en: "Programming & data" },
    items: same(["Python", "R", "SQL", "Matlab", "GitHub"]),
  },
  {
    id: "networks",
    name: { es: "Redes y sistemas", en: "Networks & systems" },
    items: same(["Cisco Packet Tracer", "Windows Server 2022", "Active Directory", "Oracle VirtualBox"]),
  },
  {
    id: "hardware",
    name: { es: "Electrónica y lógica digital", en: "Electronics & digital logic" },
    items: same(["Arduino", "Logisim Evolution"]),
  },
  {
    id: "languages",
    name: { es: "Idiomas", en: "Languages" },
    items: {
      es: ["Español (nativo)", "Inglés (intermedio)"],
      en: ["Spanish (native)", "English (intermediate)"],
    },
  },
];

// ───────────── APRENDIZAJE Y PRÓXIMOS PASOS ─────────────
// ✏️ Agrega o cambia elementos aquí. Cada uno tiene su texto en español (es) e inglés (en).
// Una lista vacía [] muestra "Próximamente".
type Item = { es: string; en: string };
export const journey: { learning: Item[]; doing: Item[]; next: Item[]; certs: Item[] } = {
  learning: [{ es: "Ciberseguridad", en: "Cybersecurity" }],
  doing: [
    {
      es: "Este portafolio, que voy mejorando a medida que aprendo",
      en: "This portfolio, which I keep improving as I learn",
    },
  ],
  next: [
    {
      es: "Un proyecto que combine redes y ciberseguridad",
      en: "A project that combines networking and cybersecurity",
    },
  ],
  certs: [],
};

// ───────────── PROYECTOS ─────────────
// Los enlaces github/demo están vacíos: cuando los tengas, pégalos entre las comillas
// y aparecerán los botones "Código" y "Demo" automáticamente.
export const projects: {
  id: string;
  categories: Category[];
  tags: string[];
  github: string;
  demo: string;
  i18n: Record<Lang, { title: string; course: string; description: string }>;
}[] = [
  {
    id: "kira",
    categories: ["ai", "software"],
    tags: ["Python", "Flask", "ChromaDB", "sentence-transformers", "API de Gemini"],
    github: "https://github.com/imontsedempsey/kira-ia",
    demo: "",
    i18n: {
      es: {
        title: "Kira IA: agente conversacional",
        course: "Inteligencia Artificial",
        description:
          "Desarrollé en equipo un agente conversacional con generación aumentada por recuperación (RAG), con búsqueda semántica sobre una base vectorial.",
      },
      en: {
        title: "Kira AI: conversational agent",
        course: "Artificial Intelligence",
        description:
          "Co-developed, as a team, a conversational agent using retrieval-augmented generation (RAG), with semantic search over a vector database.",
      },
    },
  },
  {
    id: "red",
    categories: ["networks"],
    tags: ["Cisco Packet Tracer", "Diseño de redes", "Escalabilidad"],
    github: "https://github.com/imontsedempsey/redes-via-libre",
    demo: "",
    i18n: {
      es: {
        title: "Diseño de red para centro de control ferroviario",
        course: "Redes de Computadores",
        description:
          "Diseñé, simulé y validé una red escalable para un centro de control que gestiona tres líneas ferroviarias, y la defendí oralmente en equipo como propuesta técnica.",
      },
      en: {
        title: "Network design for a railway control center",
        course: "Computer Networks",
        description:
          "Designed, simulated and validated a scalable network for a control center managing three railway lines, and defended it orally as a team as a technical proposal.",
      },
    },
  },
  {
    id: "precios",
    categories: ["ai"],
    tags: ["Python", "Machine learning", "Estadística"],
    github: "https://github.com/imontsedempsey/prediccion-precios-viviendas-chile",
    demo: "",
    i18n: {
      es: {
        title: "Análisis predictivo de precios de departamentos",
        course: "Ciencia de Datos",
        description:
          "Ejecuté el ciclo completo de análisis: limpieza de datos, estadística descriptiva y modelos de aprendizaje automático para identificar los factores que más inciden en el precio.",
      },
      en: {
        title: "Predictive analysis of apartment prices",
        course: "Data Science",
        description:
          "Carried out the full analysis cycle: data cleaning, descriptive statistics and machine learning models to identify the factors that most influence price.",
      },
    },
  },
  {
    id: "pacientes",
    categories: ["software"],
    tags: ["Python", "SQLite", "SQL"],
    github: "https://github.com/imontsedempsey/sistema-gestion-pacientes",
    demo: "",
    i18n: {
      es: {
        title: "Sistema de gestión de pacientes",
        course: "Bases de Datos",
        description:
          "Aplicación web para gestionar pacientes, médicos y citas médicas, con operaciones de crear, editar, eliminar y listar. Controla el estado de las citas (agendada, realizada o cancelada) y usa una base de datos relacional en SQLite con claves foráneas.",
      },
      en: {
        title: "Patient management system",
        course: "Databases",
        description:
          "Web application to manage patients, doctors and medical appointments, with create, edit, delete and list operations. It tracks appointment status (scheduled, completed or cancelled) and uses a relational SQLite database with foreign keys.",
      },
    },
  },
  {
    id: "automatas",
    categories: ["theory"],
    tags: ["Autómatas", "AFN / AFD", "Expresiones regulares", "Árboles binarios", "Análisis experimental"],
    github: "https://github.com/imontsedempsey/abb-vs-abbm3",
    demo: "",
    i18n: {
      es: {
        title: "Autómatas y árboles binarios de búsqueda",
        course: "Teoría de la Computación · Estructura de Datos y Algoritmos",
        description:
          "Implementé la conversión de expresiones regulares a AFN (método de Thompson) y a AFD, con búsqueda de ocurrencias en texto y simulación gráfica de los autómatas. Además, evalué experimentalmente el rendimiento de árboles binarios de búsqueda tradicionales frente a árboles construidos con la mediana de tres.",
      },
      en: {
        title: "Automata & binary search trees",
        course: "Theory of Computation · Data Structures and Algorithms",
        description:
          "Implemented the conversion of regular expressions to NFA (Thompson's method) and DFA, with text pattern matching and graphical simulation of the automata. I also experimentally compared the performance of traditional binary search trees against trees built with median-of-three.",
      },
    },
  },
];

// ───────────── TEXTOS DE LA PÁGINA ─────────────
type Copy = {
  nav: { about: string; projects: string; skills: string; learning: string; cv: string; contact: string };
  hello: string;
  role: string;
  passion: string;
  words: string[];
  tagline: string;
  seeProjects: string;
  contactMe: string;
  aboutTitle: string;
  about: string[];
  stats: { projects: string; tools: string; languages: string };
  projectsTitle: string;
  projectsIntro: string;
  filters: Record<"all" | Category, string>;
  activities: { title: string; club: string; text: string };
  code: string;
  demo: string;
  skillsTitle: string;
  skillsIntro: string;
  linksSoon: string;
  journey: {
    title: string;
    intro: string;
    learning: { title: string; text: string };
    doing: { title: string; text: string };
    next: { title: string; text: string };
    certs: { title: string; text: string };
    soon: string;
  };
  cvTitle: string;
  cvIntro: string;
  education: string;
  degree: string;
  school: string;
  period: string;
  cvDownload: string;
  cvSoon: string;
  cvSeeking: string;
  contactTitle: string;
  contactText: string;
  copyEmail: string;
  copied: string;
  theme: string;
  language: string;
  top: string;
  menu: string;
  footer: string;
};

export const copy: Record<Lang, Copy> = {
  es: {
    nav: { about: "Sobre mí", projects: "Proyectos", skills: "Habilidades", learning: "Aprendizaje", cv: "CV", contact: "Contacto" },
    hello: "Hola, soy",
    role: "Estudiante de Ingeniería Civil en Informática y Telecomunicaciones",
    passion: "Me apasionan",
    words: ["el software", "los datos", "las redes", "la ciberseguridad", "la inteligencia artificial"],
    tagline:
      "Busco mi práctica inicial para aprender en un equipo real y aportar con lo que he construido entre software, datos y redes.",
    seeProjects: "Ver proyectos",
    contactMe: "Contáctame",
    aboutTitle: "Sobre mí",
    about: [
      "Soy estudiante de cuarto año de Ingeniería Civil en Informática y Telecomunicaciones en la Universidad Finis Terrae. Me apasiona este mundo: desde desarrollar software y analizar datos hasta diseñar las redes que hacen posible que todo se conecte. Me interesa especialmente la ciberseguridad: cómo proteger lo que construimos y conectamos.",
      "Uso este portafolio para que me conozcan más: lo que hago, lo que aprendo y los proyectos con los que voy creciendo. Estoy buscando mi práctica inicial, así que si crees que puedo aportar a tu equipo, me encantará conversar.",
    ],
    stats: { projects: "proyectos", tools: "herramientas", languages: "idiomas" },
    projectsTitle: "Proyectos",
    projectsIntro: "Trabajos de mis cursos y proyectos en equipo. Filtra por área:",
    filters: { all: "Todos", ai: "IA y datos", networks: "Redes", software: "Software", theory: "Teoría" },
    activities: {
      title: "Actividades extracurriculares",
      club: "Club de Ciberseguridad BitBastion · Universidad Finis Terrae",
      text: "Participo en el club de ciberseguridad de mi universidad, donde me sigo formando en seguridad informática.",
    },
    code: "Código",
    demo: "Demo",
    skillsTitle: "Habilidades",
    skillsIntro: "Programación, datos, redes y electrónica digital, con interés en ciberseguridad.",
    linksSoon: "pronto",
    journey: {
      title: "Aprendiendo y próximos pasos",
      intro: "Lo que estoy aprendiendo, lo que estoy construyendo ahora y lo que quiero lograr.",
      learning: { title: "Estoy aprendiendo", text: "Áreas que estoy estudiando y quiero profundizar." },
      doing: { title: "Estoy realizando", text: "En lo que estoy trabajando ahora." },
      next: { title: "Quiero hacer", text: "Proyectos e ideas que tengo en mente." },
      certs: { title: "Certificaciones", text: "Cursos y certificados que he obtenido." },
      soon: "Próximamente",
    },
    cvTitle: "Currículum",
    cvIntro: "Un resumen de mi formación y mi CV completo para descargar.",
    education: "Formación",
    degree: "Ingeniería Civil en Informática y Telecomunicaciones",
    school: "Universidad Finis Terrae · Santiago, Chile",
    period: "4.º año · en curso",
    cvDownload: "Descargar CV",
    cvSoon: "CV disponible pronto",
    cvSeeking: "Buscando práctica inicial",
    contactTitle: "Contacto",
    contactText: "¿Tienes una oportunidad, un proyecto o solo quieres conversar? Escríbeme.",
    copyEmail: "Copiar correo",
    copied: "¡Copiado!",
    theme: "Cambiar tema claro/oscuro",
    language: "Idioma",
    top: "Volver arriba",
    menu: "Abrir menú",
    footer: "Hecho con Next.js y desplegado en Vercel",
  },
  en: {
    nav: { about: "About", projects: "Projects", skills: "Skills", learning: "Learning", cv: "Résumé", contact: "Contact" },
    hello: "Hi, I'm",
    role: "Civil Engineering student in Computer Science & Telecommunications",
    passion: "I'm passionate about",
    words: ["software", "data", "networks", "cybersecurity", "artificial intelligence"],
    tagline:
      "I'm looking for my first internship to learn on a real team and contribute with what I've built across software, data and networks.",
    seeProjects: "See projects",
    contactMe: "Get in touch",
    aboutTitle: "About me",
    about: [
      "I'm a fourth-year Civil Engineering student in Computer Science and Telecommunications at Universidad Finis Terrae. I'm passionate about this world: from developing software and analyzing data to designing the networks that make everything connect. I'm especially interested in cybersecurity: how to protect what we build and connect.",
      "I use this portfolio so people can get to know me better: what I do, what I'm learning and the projects I'm growing with. I'm looking for my first internship, so if you think I could add value to your team, I'd love to talk.",
    ],
    stats: { projects: "projects", tools: "tools", languages: "languages" },
    projectsTitle: "Projects",
    projectsIntro: "Coursework and team projects. Filter by area:",
    filters: { all: "All", ai: "AI & data", networks: "Networks", software: "Software", theory: "Theory" },
    activities: {
      title: "Extracurricular activities",
      club: "BitBastion Cybersecurity Club · Universidad Finis Terrae",
      text: "I take part in my university's cybersecurity club, where I keep training in information security.",
    },
    code: "Code",
    demo: "Demo",
    skillsTitle: "Skills",
    skillsIntro: "Programming, data, networks and digital electronics, with an interest in cybersecurity.",
    linksSoon: "soon",
    journey: {
      title: "Learning & next steps",
      intro: "What I'm learning, what I'm building right now and what I want to achieve.",
      learning: { title: "Learning", text: "Areas I'm studying and want to go deeper into." },
      doing: { title: "Working on", text: "What I'm building right now." },
      next: { title: "Want to build", text: "Projects and ideas I have in mind." },
      certs: { title: "Certifications", text: "Courses and certificates I've earned." },
      soon: "Coming soon",
    },
    cvTitle: "Résumé",
    cvIntro: "A summary of my education and my full CV to download.",
    education: "Education",
    degree: "Civil Engineering in Computer Science & Telecommunications",
    school: "Universidad Finis Terrae · Santiago, Chile",
    period: "4th year · in progress",
    cvDownload: "Download CV",
    cvSoon: "CV coming soon",
    cvSeeking: "Seeking a first internship",
    contactTitle: "Contact",
    contactText: "Have an opportunity, a project, or just want to chat? Write to me.",
    copyEmail: "Copy email",
    copied: "Copied!",
    theme: "Toggle light/dark theme",
    language: "Language",
    top: "Back to top",
    menu: "Open menu",
    footer: "Built with Next.js and deployed on Vercel",
  },
};
