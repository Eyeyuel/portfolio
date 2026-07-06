import { ResumeData } from "@/types/resume";
import profile from "@/public/pfp.png";

export const resumeData: ResumeData = {
  personal: {
    name: "Eyuel Teklu",
    title: "Full-Stack Developer | Software Engineer",
    summary:
      "Full-Stack Software Engineer with 2+ years of experience building scalable web applications using Next.js, NestJS, Node.js, and TypeScript. Strong experience in microservices architecture, Nx monorepos, and REST API development with a focus on performance, scalability, and clean system design.",
    photo: profile,
    email: "eyueltk@gmail.com",
    phone: "+251 979 409 973",
    location: "Addis Ababa, Ethiopia",
    github: "https://github.com/Eyeyuel",
    linkedin: "https://www.linkedin.com/in/eyuel-teklu",
    portfolio: "https://eyuel-teklu-portfolio.vercel.app/",
  },

  summary:
    "Software Engineer specializing in TypeScript, Next.js, NestJS, and Node.js with strong experience in building scalable backend systems, microservices, and Nx monorepo architectures. Passionate about system design, clean architecture, and building production-ready full-stack applications.",

  skills: [
    {
      name: "Languages",
      skills: ["TypeScript", "JavaScript", "Python", "Java"],
    },
    {
      name: "Frontend",
      skills: ["Next.js", "React", "Angular", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      name: "Backend",
      skills: ["NestJS", "Node.js", "Express.js", "REST APIs", "Microservices"],
    },
    {
      name: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      name: "Architecture",
      skills: ["Microservices", "Nx Monorepo", "System Design"],
    },
    {
      name: "Tools & DevOps",
      skills: ["Docker", "Git", "GitHub", "RabbitMQ", "Postman", "Insomnia"],
    },
  ],

  experience: [
    {
      title: "Full-Stack Developer",
      company: "Personal Projects",
      period: "2024 - Present",
      highlights: [
        "Built scalable full-stack applications using Next.js and NestJS with microservices architecture",
        "Designed and implemented Nx monorepo architecture for large-scale applications",
        "Developed event-driven systems using RabbitMQ for service communication",
        "Designed and optimized PostgreSQL/MySQL databases for performance and scalability",
        "Implemented authentication, authorization, and role-based access control systems",
        "Built RESTful APIs and integrated third-party services",
      ],
    },
    {
      title: "Freelance IT Support Technician",
      company: "Self-employed",
      period: "2023 - Present",
      highlights: [
        "Provided technical support for software, hardware, and network issues",
        "Installed and maintained Linux and Windows systems",
        "Performed system troubleshooting, maintenance, and optimization",
      ],
    },
    {
      title: "Programming & Computer Skills Instructor",
      company: "Local Tech Training",
      period: "2023",
      highlights: [
        "Taught full-stack development and Python programming",
        "Guided students through hands-on coding and debugging exercises",
        "Explained complex programming concepts in simple, practical ways",
      ],
    },
  ],

  projects: [
    {
      title: "Multi-Tenant Inventory Management System",
      role: "Full-Stack Developer",
      techStack: ["Nx", "NestJS", "Next.js", "RabbitMQ", "PostgreSQL"],
      description:
        "Scalable multi-tenant inventory system built using Nx monorepo and microservices architecture.",
      highlights: [
        "Built microservices-based architecture with NestJS",
        "Implemented RabbitMQ for inter-service communication",
        "Optimized PostgreSQL queries for high performance",
        "Improved scalability and system maintainability",
      ],
    },
    {
      title: "Real Estate Payment System",
      role: "Full-Stack Developer",
      techStack: ["Next.js", "Node.js", "MySQL"],
      description:
        "Full-stack system for managing payments and member workflows.",
      highlights: [
        "Built secure REST APIs for payment processing",
        "Designed and managed relational MySQL database",
      ],
    },
    {
      title: "Mekazino Inventory System",
      role: "Frontend Developer",
      techStack: ["React", "Next.js", "Tailwind CSS"],
      description:
        "Inventory dashboard system with analytics and reporting features.",
    },
  ],

  education: {
    degree: "Bachelor of Science in Software Engineering",
    school: "Microlink Information Technology & Business College",
    gpa: "3.8 / 4.0",
  },

  languages: [
    { name: "English", proficiency: "Professional" },
    { name: "Amharic", proficiency: "Professional" },
    { name: "Tigrinya", proficiency: "Professional" },
  ],

  interests: [
    "Artificial Intelligence",
    "Robotics",
    "Open Source",
    "System Design",
    "Game Development",
  ],
};

// import { ResumeData } from "@/types/resume";
// import profile from "@/public/pfp.png";

// export const resumeData: ResumeData = {
//   personal: {
//     name: "Eyuel Teklu",
//     title: "Full-Stack Developer",
//     summary:
//       "Software Engineering graduate with 2+ years of experience building scalable web applications. Passionate about clean architecture and open source.",
//     photo: profile,
//     email: "eyuel@example.com",
//     phone: "+251 912 345 678",
//     location: "Addis Ababa, Ethiopia",
//     github: "https://github.com/eyuel",
//     linkedin: "https://linkedin.com/in/eyuel",
//     portfolio: "https://eyuel.dev",
//   },
//   summary:
//     "I'm a full‑stack developer specializing in TypeScript, React, Node.js, and cloud‑native architectures. I enjoy solving complex problems and contributing to open‑source projects in AI and game development.",
//   skills: [
//     {
//       name: "Languages",
//       skills: ["TypeScript", "JavaScript", "Python", "Java"],
//     },
//     {
//       name: "Frontend",
//       skills: ["Next.js", "React", "Angular", "Tailwind CSS"],
//     },
//     { name: "Backend", skills: ["NestJS", "Node.js", "Express"] },
//     { name: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB"] },
//     {
//       name: "Architecture",
//       skills: ["Microservices", "Nx Monorepo", "REST APIs"],
//     },
//     {
//       name: "Tools",
//       skills: ["Docker", "Git", "GitHub", "RabbitMQ", "Postman", "Insomnia"],
//     },
//   ],
//   experience: [
//     {
//       title: "Full-Stack Developer",
//       company: "Personal Projects",
//       period: "2024 - Present",
//       highlights: [
//         "Built scalable inventory management system using Nx monorepo with NestJS and Next.js",
//         "Designed event‑driven architecture with RabbitMQ for real‑time updates",
//         "Implemented CI/CD pipelines with Docker and GitHub Actions",
//       ],
//     },
//     {
//       title: "Freelance IT Support",
//       company: "Self‑employed",
//       period: "2022 - 2024",
//       highlights: [
//         "Provided technical support and network setup for small businesses",
//         "Configured and maintained Linux servers and cloud services",
//       ],
//     },
//     {
//       title: "Programming Instructor",
//       company: "Local Tech Hub",
//       period: "2023",
//       highlights: [
//         "Taught introductory Python and web development to beginners",
//         "Developed curriculum and hands‑on projects",
//       ],
//     },
//   ],
//   projects: [
//     {
//       title: "Inventory Management System",
//       role: "Full‑Stack Developer",
//       techStack: ["Nx", "NestJS", "Next.js", "RabbitMQ", "PostgreSQL"],
//       description:
//         "A microservices‑based inventory system with real‑time stock updates and role‑based access control.",
//       highlights: [
//         "Reduced order processing time by 40%",
//         "Handled 10k+ concurrent users",
//       ],
//     },
//     {
//       title: "Real Estate Payment System",
//       role: "Backend Developer",
//       techStack: ["Node.js", "Express", "MongoDB", "Stripe"],
//       description:
//         "Secure payment gateway integration for property purchases and rental management.",
//     },
//     {
//       title: "Mekazino Inventory",
//       role: "Frontend Developer",
//       techStack: ["React", "Redux", "Tailwind CSS"],
//       description:
//         "Dashboard for tracking casino inventory with analytics and reporting.",
//     },
//   ],
//   education: {
//     degree: "Bachelor of Software Engineering",
//     school: "Microlink Information Technology & Business College",
//     gpa: "3.8 / 4.0",
//   },
//   languages: [
//     { name: "English", proficiency: "Professional" },
//     { name: "Amharic", proficiency: "Native" },
//     { name: "Tigrinya", proficiency: "Native" },
//   ],
//   interests: [
//     "Artificial Intelligence",
//     "Robotics",
//     "Open Source",
//     "Game Development",
//   ],
// };
