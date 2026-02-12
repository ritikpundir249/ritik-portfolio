import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  techImage,
  techImageCopy,
  techImageCopy2,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Java Backend Developer",
    icon: web,
  },
  {
    title: "Spring Boot Developer",
    icon: mobile,
  },
  {
    title: "Full Stack Java Developer",
    icon: backend,
  },
  {
    title: "API Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Java Backend Developer",
    // company_name: "Starbucks",
    icon: starbucks,
    iconBg: "#383E56",
    // date: "March 2020 - April 2021",
    points: [
      "Designing and developing scalable backend applications using Java and Spring Boot.",
      "Building RESTful APIs and implementing secure authentication systems.",
      "Working with relational and NoSQL databases for efficient data management.",
      "Applying clean architecture and object-oriented programming principles.",
    ],
  },
  {
    title: "Java Developer Intern",
    company_name: "CodeForSuccess Pvt. Ltd.",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "May 2025 – Nov 2025",
    points: [
      "Built backend modules using Java and Spring Boot.",
      "Designed database schemas and handled CRUD operations.",
      "Debugged and tested APIs using Postman.",
      "Participated in Agile development processes.",
    ],
  },
  {
    title: "Microservices Developer",
    // company_name: "Shopify",
    icon: shopify,
    iconBg: "#383E56",
    // date: "Jan 2022 - Jan 2023",
    points: [
      "Designed independent microservices using Spring Boot.",
      "Implemented inter-service communication using REST APIs.",
      "Worked with MongoDB for flexible data storage.",
      "Containerized applications using Docker.",
    ],
  },
  {
    title: "Full Stack Java Developer",
    // company_name: "Meta",
    icon: meta,
    iconBg: "#E6DEDD",
    // date: "Jan 2023 - Present",
    points: [
      "Developed backend services using Java and Spring Boot.",
      "Integrated frontend with backend APIs.",
      "Implemented role-based access control.",
      "Managed deployment on cloud platforms.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Banking Management System",
    description:
      "A secure backend application developed using Java and Spring Boot that allows users to create accounts, transfer funds, and manage transactions securely.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "springboot",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
      {
        name: "jwt",
        color: "orange-text-gradient",
      },
    ],
    image: techImage,
    source_code_link: "https://github.com/ritikpundir249",
  },
  {
    name: "E-Commerce Backend API",
    description:
      "A scalable RESTful API built using Spring Boot that handles product management, user authentication, cart functionality, and order processing.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "springboot",
        color: "green-text-gradient",
      },
      {
        name: "restapi",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "orange-text-gradient",
      },
    ],
    image: techImageCopy,
    source_code_link: "https://github.com/ritikpundir249",
  },
  {
    name: "Task Management Microservices",
    description:
      "A microservices-based task management system built using Spring Boot that allows users to create, assign, and track tasks.",
    tags: [
      {
        name: "microservices",
        color: "blue-text-gradient",
      },
      {
        name: "springboot",
        color: "green-text-gradient",
      },
      {
        name: "docker",
        color: "pink-text-gradient",
      },
      {
        name: "java",
        color: "orange-text-gradient",
      },
    ],
    image: techImageCopy2,
    source_code_link: "https://github.com/ritikpundir249",
  },
];

export { services, technologies, experiences, testimonials, projects };
