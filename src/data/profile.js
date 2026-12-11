// =====================================================================
//  Toda tu información personal está aquí.
//  Si quieres cambiar un texto, un link o una tecnología, edita este
//  archivo: los componentes leen de aquí y se actualizan solos.
// =====================================================================

export const profile = {
  name: "Jesus Urcia",
  shortName: "JsusDev",
  roles: ["Full-Stack Developer", "Mobile Developer", "Software Engineer", "Data Enthusiast"],
  tagline:
    "Systems & Computer Engineering student building web and mobile apps that solve real problems.",
  location: "Chiclayo, Peru",
  email: "jsus72.dev@gmail.com",
  // Número con código de país (51 = Perú), sin "+", espacios ni guiones
  whatsapp: "51950196622",
  cv: "/cv.pdf", // Pon tu CV en /public/cv.pdf
  cvFileName: "Jesus_Urcia_CV.pdf", // Nombre con el que se descarga el CV
};

export const links = {
  github: "https://github.com/jsus-dev",
  linkedin: "https://www.linkedin.com/in/jesus-urcia-ju",
  email: `mailto:${profile.email}`,
  whatsapp: `https://wa.me/${profile.whatsapp}`,
};

// Menú: el orden debe coincidir con el orden de las secciones en App.jsx
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I'm a 10th-semester Systems and Computer Engineering student at USAT, about to earn my bachelor's degree. I enjoy turning ideas into products people can actually use, from the database all the way to the interface.",
    "My main focus is full-stack web development, mobile apps and data analysis. I'm always learning new tools; right now I'm diving into cross-platform mobile development with Flutter and React Native.",
  ],
  info: [
    { label: "Location", value: "Chiclayo, Peru" },
    { label: "Degree", value: "B.S. Systems & Computer Eng. (10th semester)" },
    { label: "Focus", value: "Web · Mobile · Data" },
    { label: "Freelance", value: "Available", highlight: true },
  ],
  stats: [
    { value: "+12", label: "Academic & personal projects" },
    { value: "10th", label: "Semester · Bachelor's soon" },
  ],
};

// Línea de tiempo. Completa los campos marcados con TODO.
export const education = [
  {
    period: "Mar 2021 - Present", // TODO: año de inicio, p. ej. "2021 — Present"
    title: "B.S. in Systems and Computer Engineering",
    place: "Universidad Católica Santo Toribio de Mogrovejo (USAT)",
    description: "10th semester, about to graduate with a bachelor's degree.",
  },
];

export const experience = [
  {
    period: "Jan 2026 - Mar 2026", // TODO: confirma el periodo de tus prácticas
    title: "Android Mobile Application Development Intern", // TODO: tu puesto exacto
    place: "Restaurant.PE",
    description: "Android interface layout and REST API consumption for restaurant management apps.", // TODO: ajusta a lo que hiciste
  },
];

// Íconos de lucide-react (nombres en components/organisms/ServicesSection.jsx)
export const services = [
  {
    icon: "Globe",
    title: "Full-Stack Web",
    description: "Responsive web apps with React, Vue or Laravel, from the UI to the database.",
  },
  {
    icon: "Smartphone",
    title: "Mobile Apps",
    description: "Native Android apps with Java and Kotlin, and cross-platform apps on the way.",
  },
  {
    icon: "Server",
    title: "APIs & Backend",
    description: "REST APIs with Flask, FastAPI or Spring Boot, backed by PostgreSQL or MySQL.",
  },
  {
    icon: "ChartColumn",
    title: "Data Analysis",
    description: "Cleaning, analyzing and visualizing data with Python to support decisions.",
  },
];

// IDs de https://skillicons.dev (los mismos del README de GitHub)
export const technologies = [
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "JavaScript", icon: "js" },
  { name: "Vue", icon: "vue" },
  { name: "React", icon: "react" },
  { name: "PHP", icon: "php" },
  { name: "Laravel", icon: "laravel" },
  { name: "Python", icon: "py" },
  { name: "Flask", icon: "flask" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "Java", icon: "java" },
  { name: "Spring Boot", icon: "spring" },
  { name: "Kotlin", icon: "kotlin" },
  { name: "Android Studio", icon: "androidstudio" },
  { name: "PostgreSQL", icon: "postgres" },
  { name: "MySQL", icon: "mysql" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "VS Code", icon: "vscode" },
  { name: "IntelliJ IDEA", icon: "idea" },
  { name: "Figma", icon: "figma" },
  { name: "Notion", icon: "notion" },
  { name: "Postman", icon: "postman" },
];

// =====================================================================
//  Proyectos desde GitHub
//  Se muestran los repos (de ambas cuentas) que tengan el topic "portfolio".
//  Topics opcionales de categoría: web, mobile, data, backend, academic.
//  Imagen: sube un "preview.png" a la raíz de cada repo.
// =====================================================================
export const github = {
  users: ["jsus-dev", "jsusurcia"],
  topic: "portfolio",
  // Opcional: textos en inglés que reemplazan los de GitHub, por repo.
  // Clave = "usuario/repo"
  overrides: {
    // "jsusurcia/CamposGoAPI": {
    //   title: "Campus Go API",
    //   description: "REST API for the Campus Go mobile app.",
    //   image: "/projects/campus-go.png",
    // },
  },
};

export const projectFilters = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Backend", value: "backend" },
  { label: "Data", value: "data" },
  { label: "Academic", value: "academic" },
];
