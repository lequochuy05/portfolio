export const profile = {
  name: 'Le Quoc Huy',
  alias: 'WucHuy',
  role: 'Backend Developer',
  email: 'wuchuy05.dev@gmail.com',
  location: 'Da Nang, Vietnam',
  availability: 'Open to backend internship opportunities',
  github: 'https://github.com/lequochuy05',
  facebook: 'https://www.facebook.com/lqh205',
};

export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Experience',
    href: '#experience',
  },
  {
    id: 5,
    name: 'Contact',
    href: '#contact',
  },
];

export const heroStats = [
  { value: '03+', label: 'Production-style projects' },
  { value: '10+', label: 'Core technologies' },
  { value: '24/7', label: 'Learning mindset' },
];

export const techStack = [
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'JWT', icon: 'https://cdn.worldvectorlogo.com/logos/jwt-3.svg' },
  { name: 'WebSocket', icon: 'https://cdn.worldvectorlogo.com/logos/websocket.svg' },
  { name: 'React', icon: '/assets/react.svg' },
  { name: 'Tailwind', icon: '/assets/tailwindcss.png' },
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
];

export const socialLinks = [
  { name: 'GitHub', href: profile.github, icon: '/assets/github.svg' },
  { name: 'Facebook', href: profile.facebook, icon: '/assets/facebook.svg' },
];

export const cvOptions = [
  {
    id: 'backend-fullstack',
    label: 'Backend / Full-Stack CV',
    subtitle: 'Java · Spring Boot · Redis · PostgreSQL',
    href: '/cv/LeQuocHuy_CV_FS.pdf',
    fileName: 'LeQuocHuy_CV_Backend_FullStack.pdf',
  },
  {
    id: 'web',
    label: 'Web Developer CV',
    subtitle: 'React · Spring Boot · REST · CI/CD',
    href: '/cv/LeQuocHuy_CV_Web.pdf',
    fileName: 'LeQuocHuy_CV_Web.pdf',
  },
];

export const myProjects = [
  {
    title: 'QR Ordering System',
    desc: 'An event-driven F&B platform capable of handling real-time, concurrent orders. It replaces traditional waitstaff with a direct-to-kitchen QR flow, reducing order latency by ~70%.',
    subdesc:
      'Engineered with Java, Spring Boot, WebSockets, PostgreSQL, and React. Solves concurrency & state sync ensuring < 200ms updates, with a normalized schema handling variable options and partial PATCH endpoints.',
    liveUrl: 'https://wqros.app',
    repoUrl: 'https://github.com/lequochuy05/order_by_qr',
    texture: '/textures/project/project1.mp4',
    textureType: 'video',
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    spotlightGradient:
      'radial-gradient(circle at top right, rgba(170, 60, 48, 0.28), transparent 62%)',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Spring Boot',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
      },
      {
        id: 3,
        name: 'PostgreSQL',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
    ],
  },
  {
    title: 'Onix - Shoes Shop',
    desc: 'A native Android commerce app focused on secure state management, authenticated flows, and reliable shopping cart behavior.',
    subdesc:
      'Developed with Kotlin, Android SDK, and Firebase. Firestore powers synchronized product, cart, and checkout states while Firebase Auth handles account access and user sessions.',
    liveUrl: null,
    repoUrl: 'https://github.com/lequochuy05/Onix',
    texture: null,
    textureType: null,
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: null,
    spotlightGradient:
      'radial-gradient(circle at top right, rgba(47, 103, 182, 0.34), transparent 62%)',
    tags: [
      {
        id: 1,
        name: 'Kotlin',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg',
      },
      {
        id: 2,
        name: 'Firebase',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
      },
    ],
  },
  {
    title: 'Hotel Management System',
    desc: 'A booking and administration system that models rooms, reservations, payment states, and internal staff workflows.',
    subdesc:
      'Built with PHP, MySQL, JavaScript, and HTML/CSS. The application includes custom role-based access control to separate Admin and Staff permissions across operational screens.',
    liveUrl: null,
    repoUrl: 'https://github.com/lequochuy05/HotelManagement',
    texture: null,
    textureType: null,
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#0E1F1F',
      border: '0.2px solid #0E2D2D',
      boxShadow: '0px 0px 60px 0px #2D88714D',
    },
    spotlight: null,
    spotlightGradient:
      'radial-gradient(circle at top right, rgba(45, 136, 113, 0.34), transparent 62%)',
    tags: [
      {
        id: 1,
        name: 'PHP',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
      },
      {
        id: 2,
        name: 'MySQL',
        path: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
      },
    ],
  },
];

export const workExperiences = [
  {
    id: 1,
    name: 'Vietnam - Korea University (VKU)',
    pos: '3rd-year Information Technology Student',
    duration: '2023 - Present',
    title:
      'Focusing on backend engineering, databases, API design, and scalable system fundamentals. I care about clean architecture, maintainable code, and practical problem solving.',
    icon: '/assets/framer.svg',
    animation: 'idle',
  },
  {
    id: 2,
    name: 'Backend Engineering Track',
    pos: 'Java / Spring Boot / SQL',
    duration: 'Current focus',
    title:
      'Building stronger foundations in Spring Boot, relational data modeling, realtime workflows, authentication, and deployment-ready backend services.',
    icon: '/assets/notion.svg',
    animation: 'salute',
  },
  {
    id: 3,
    name: 'Open to Work',
    pos: 'Backend Engineering Intern',
    duration: 'Available now',
    title:
      'Looking for opportunities to contribute to real systems, learn from experienced engineers, and improve reliability, performance, and developer experience.',
    icon: '/assets/github.svg',
    animation: 'victory',
  },
];
