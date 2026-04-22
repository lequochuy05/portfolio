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
    name: 'Contact',
    href: '#contact',
  },
];

export const myProjects = [
  {
    title: 'QR Ordering System',
    desc: 'An event-driven F&B platform capable of handling real-time, concurrent orders. It replaces traditional waitstaff with a direct-to-kitchen QR flow, reducing order latency by ~70%.',
    subdesc:
      'Engineered with Java, Spring Boot, WebSockets, PostgreSQL, and React. Solves concurrency & state sync ensuring < 200ms updates, with a normalized schema handling variable options and partial PATCH endpoints.',
    href: 'https://order-by-qr.vercel.app/menu?tableCode=c21edc13d371',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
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
    ],
  },
  {
    title: 'Onix - Shoes Shop',
    desc: 'Native Android e-commerce application focusing on secure state management and real-time sync. Utilizes robust UI state management across a complex shopping cart and checkout flow.',
    subdesc:
      'Developed with Kotlin, Android SDK, and Firebase. Integrates Firestore for real-time state synchronization across instances and Firebase Auth for a secure authentication flow.',
    href: 'https://github.com/lequochuy05/Onix',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight2.png',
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
    desc: 'A full-cycle booking and administration system with comprehensive Role-Based Access Control (RBAC). Architected to accurately model rooms, overlapping reservations, and payment lifecycles.',
    subdesc:
      'Built using PHP, MySQL, JavaScript, and HTML/CSS. Features a custom RBAC system built from scratch to strictly separate Admin and Staff privileges, mitigating data manipulation risks.',
    href: 'https://github.com/lequochuy05/HotelManagement',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/project-logo.png',
    logoStyle: {
      backgroundColor: '#0E1F1F',
      border: '0.2px solid #0E2D2D',
      boxShadow: '0px 0px 60px 0px #2D88714D',
    },
    spotlight: '/assets/spotlight3.png',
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
    name: 'VKU',
    pos: '3rd-year IT Student',
    duration: '2023 - Present',
    title: "Focusing on Backend Engineering, System Design & Scalability. Engineering philosophy centers around building robust, scalable, and maintainable systems with clean architecture and domain-driven design.",
    icon: '/assets/framer.svg',
    animation: 'idle',
  },
  {
    id: 2,
    name: 'Open to Work',
    pos: 'Backend Engineering Intern',
    duration: 'Available from April 2026',
    title: "Actively seeking a Backend Internship to contribute to real-world systems, solve complex performance challenges, and learn from senior engineers. Expanding expertise in Microservices, Docker, and DevOps practices.",
    icon: '/assets/notion.svg',
    animation: 'salute',
  },
];
