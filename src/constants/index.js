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
  { id: 1, name: 'Projects', href: '#work' },
  { id: 2, name: 'Toolbox', href: '#toolbox' },
  { id: 3, name: 'About', href: '#about' },
  { id: 4, name: 'Experience', href: '#experience' },
  { id: 5, name: 'Contact', href: '#contact' },
];

export const toolboxItems = [
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'MySQL',
  'WebSocket',
  'React',
  'Kotlin',
  'Git',
];

export const backendHighlights = [
  'API design',
  'Database modeling',
  'Authentication',
  'Realtime systems',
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
    desc: 'An event-driven F&B platform capable of handling real-time, concurrent orders. Replaces traditional waitstaff with a direct-to-kitchen QR flow, reducing order latency by ~70%.',
    subdesc:
      'Engineered with Java, Spring Boot, WebSockets, PostgreSQL, and React. Solves concurrency and state sync ensuring < 200ms updates, with a normalized schema handling variable options and partial PATCH endpoints.',
    metrics: [
      { value: '~70%', label: 'lower latency' },
      { value: '<200ms', label: 'responses' },
    ],
    liveUrl: 'https://wqros.app',
    repoUrl: 'https://github.com/lequochuy05/order_by_qr',
    accentRgb: '123,92,255',
    media: {
      type: 'video',
      src: '/textures/project/project1.mp4',
      alt: 'QR Ordering System realtime ordering walkthrough',
    },
    demoType: null,
    tags: ['Java', 'Spring Boot', 'WebSocket', 'PostgreSQL', 'React'],
  },
  {
    title: 'Onix - Shoes Shop',
    desc: 'A native Android commerce app focused on secure state management, authenticated flows, and reliable shopping cart behavior.',
    subdesc:
      'Developed with Kotlin, Android SDK, and Firebase. Firestore powers synchronized product, cart, and checkout states while Firebase Auth handles account access and user sessions.',
    metrics: [],
    liveUrl: null,
    repoUrl: 'https://github.com/lequochuy05/Onix',
    accentRgb: '255,77,157',
    media: null,
    demoType: 'phones',
    tags: ['Kotlin', 'Android SDK', 'Firebase'],
  },
  {
    title: 'Hotel Management System',
    desc: 'A booking and administration system that models rooms, reservations, payment states, and internal staff workflows.',
    subdesc:
      'Built with PHP, MySQL, JavaScript, and HTML/CSS. Includes custom role-based access control to separate Admin and Staff permissions across operational screens.',
    metrics: [],
    liveUrl: null,
    repoUrl: 'https://github.com/lequochuy05/HotelManagement',
    accentRgb: '77,243,255',
    media: null,
    demoType: 'rooms',
    tags: ['PHP', 'MySQL', 'JavaScript', 'RBAC'],
  },
];

export const workExperiences = [
  {
    id: 1,
    step: '01',
    accent: '#4DF3FF',
    name: 'Vietnam - Korea University (VKU)',
    pos: '3rd-year Information Technology Student',
    duration: '2023 - Present',
    title:
      'Focusing on backend engineering, databases, API design, and scalable system fundamentals. I care about clean architecture, maintainable code, and practical problem solving.',
  },
  {
    id: 2,
    step: '02',
    accent: '#9A85FF',
    name: 'Backend Engineering Track',
    pos: 'Java / Spring Boot / SQL',
    duration: 'Current focus',
    title:
      'Building stronger foundations in Spring Boot, relational data modeling, realtime workflows, authentication, and deployment-ready backend services.',
  },
  {
    id: 3,
    step: '03',
    accent: '#FF4D9D',
    name: 'Open to Work',
    pos: 'Backend Engineering Intern',
    duration: 'Available now',
    title:
      'Looking for opportunities to contribute to real systems, learn from experienced engineers, and improve reliability, performance, and developer experience.',
  },
];
