import { ResumeData } from "@/types/resume";
import profile from "@/public/pfp.png";
import mekazino from "@/public/mekazino.png";
import nestjsLogo from "@/public/nestjsLogo.png";

export const resumeData: ResumeData = {
  personal: {
    name: "Eyuel Teklu",
    title: "Full-Stack Developer | React, Next.js & NestJS",
    shortRole: "Full-Stack & Mobile Developer",
    heroHighlight: "React, Next.js & NestJS",
    heroBio:
      "Full-Stack Developer with 3 years of experience building scalable web applications, AI-powered backends, Telegram bots, and mobile apps.",
    currentlyWorkingOn:
      "Currently working on Nx monorepo microservices with NestJS.",
    summary:
      "Full-Stack Developer with 3 years of professional development experience, specializing in building modern web applications using React, Next.js, Node.js, NestJS, and TypeScript. Strong understanding of frontend architecture, backend development, database design, authentication, AI APIs, background processing, messaging systems, and production deployment.",
    photo: profile,
    email: "eyueltk@gmail.com",
    phone: "+251 979 409 973",
    location: "Addis Ababa, Ethiopia",
    github: "https://github.com/Eyeyuel",
    linkedin: "https://www.linkedin.com/in/eyuel-teklu",
    telegram: "https://t.me/Eyuel_Teklu",
    telegramHandle: "@Eyuel_Teklu",
    instagram: "https://www.instagram.com/eyeyuel/",
    instagramHandle: "@eyeyuel",
    portfolio: "https://eyuel-teklu-portfolio.vercel.app/",
  },

  summary: [
    "Full-Stack Developer with 3 years of professional development experience, specializing in building modern web applications using React, Next.js, Node.js, NestJS, and TypeScript. Experienced in developing responsive user interfaces, scalable backend services, REST APIs, and microservice-based applications.",
    "Strong understanding of frontend architecture, backend development, database design, authentication, third-party integrations, and application security. Experienced in working with AI services, background processing, messaging systems, mobile apps (Flutter & Kotlin/Android), and production application requirements.",
  ],

  skills: [
    {
      name: "Languages",
      skills: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin"],
    },
    {
      name: "Frontend",
      skills: [
        "React",
        "Next.js",
        "Angular",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "shadcn/ui",
        "Jetpack Compose",
      ],
    },
    {
      name: "Backend",
      skills: [
        "Node.js",
        "NestJS",
        "Express.js",
        "REST APIs",
        "Microservices",
        "Telegram Bot Development",
      ],
    },
    {
      name: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis"],
    },
    {
      name: "Architecture & Messaging",
      skills: [
        "Nx Monorepo",
        "RabbitMQ",
        "Redis",
        "BullMQ",
        "ARQ",
        "Background Jobs",
        "Event-Driven Communication",
      ],
    },
    {
      name: "Mobile",
      skills: ["Flutter", "Android Development", "Kotlin", "Jetpack Compose"],
    },
    {
      name: "AI & Integrations",
      skills: [
        "Google Gemini API",
        "Speech-to-Text",
        "AI Data Extraction",
        "Third-Party APIs",
        "Webhooks",
      ],
    },
    {
      name: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "Postman",
        "Insomnia",
        "Prisma",
        "TypeORM",
        "FFmpeg",
        "Linux",
        "Windows",
      ],
    },
    {
      name: "Practices",
      skills: [
        "Responsive Design",
        "Reusable Components",
        "Auth & RBAC",
        "Database Design",
        "API Integration",
        "Performance Optimization",
        "Debugging",
        "Application Security",
      ],
    },
  ],

  softSkills: [
    "Problem Solving",
    "Communication",
    "Teamwork",
    "Adaptability",
    "Attention to Detail",
    "Fast Learning",
  ],

  experience: [
    {
      title: "Senior Full-Stack Developer",
      company: "Fanaye Technologies",
      period: "Jul 16, 2026 – Nov 13, 2026",
      category: "primary",
      highlights: [
        "Developed and maintained full-stack web applications using React, Next.js, Node.js, NestJS, and TypeScript.",
        "Built responsive, user-friendly interfaces with reusable components focused on performance, usability, and maintainable frontend architecture.",
        "Designed and developed backend services, REST APIs, and core application business logic.",
        "Worked with microservice-based architectures and integrated services using messaging technologies such as RabbitMQ.",
        "Designed and integrated database solutions using PostgreSQL, MySQL, and MongoDB.",
        "Implemented authentication, authorization, user roles, and secure API communication.",
        "Integrated third-party services, AI APIs, speech-to-text services, Telegram bots, and external systems.",
        "Built asynchronous operations, background jobs, webhooks, and automated workflows.",
        "Prepared applications for production by configuring Docker environments and environment variables while collaborating with the DevOps team on deployment.",
        "Troubleshot application issues, improved existing functionality, and maintained high code quality.",
      ],
    },
    {
      title: "Full-Stack Developer",
      company: "Personal Projects",
      period: "2024 – Present",
      category: "primary",
      highlights: [
        "Designed, developed, and maintained full-stack applications using Next.js, NestJS, React, Node.js, and TypeScript.",
        "Built scalable REST APIs, microservices, and Nx monorepo architectures for maintainable multi-service systems.",
        "Designed and optimized PostgreSQL, MySQL, and MongoDB schemas and implemented RBAC and authentication.",
        "Integrated AI pipelines, background job workers, Docker workflows, and modern Git practices.",
      ],
    },
    {
      title: "Freelance IT Support Technician",
      company: "Self-Employed",
      period: "2023 – Present",
      category: "additional",
      highlights: [
        "Provided computer hardware and software troubleshooting and maintenance services.",
        "Installed and configured Windows and Linux operating systems.",
        "Assisted with networking, system configuration, software installation, and technical issues.",
        "Helped users understand and resolve everyday computer-related problems.",
      ],
    },
    {
      title: "Programming & Computer Basics Instructor",
      company: "Local Tech Training",
      period: "2023",
      category: "additional",
      highlights: [
        "Taught full-stack web development and Python programming (fundamentals, OOP, classes, methods, and modules).",
        "Delivered computer basics classes covering Microsoft Word, Excel, PowerPoint, and general computer skills.",
        "Guided students through practical coding exercises to strengthen debugging and problem-solving skills.",
      ],
    },
  ],

  projects: [
    {
      title: "Multi-Tenant Inventory Management System",
      role: "Full-Stack Developer",
      tier: "featured",
      techStack: [
        "Nx",
        "NestJS",
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "RabbitMQ",
        "Docker",
      ],
      description:
        "Scalable multi-tenant inventory system built on an Nx monorepo with NestJS microservices, RabbitMQ event communication, PostgreSQL, RBAC, and Next.js management dashboards.",
      highlights: [
        "Built backend microservices for inventory, products, purchases, sales, and user management.",
        "Developed REST APIs and integrated microservices with RabbitMQ inside an Nx monorepo.",
        "Designed PostgreSQL schemas for products, categories, stock, and inventory locations with RBAC.",
        "Built frontend management dashboards using Next.js and React.",
      ],
      githubUrl: "https://github.com/Eyeyuel/inventory-system",
    },
    {
      title: "Muday (ሙዳይ) — AI-Powered Expense Tracker",
      role: "Full-Stack & Mobile Developer",
      tier: "featured",
      techStack: [
        "NestJS",
        "TypeScript",
        "React",
        "Flutter",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
        "Gemini AI",
        "Telegram Bot API",
      ],
      description:
        "Voice-first personal finance platform supporting Amharic & English voice messages, AI receipt extraction, a Telegram bot, a React dashboard, and a Flutter mobile app with bank SMS detection.",
      highlights: [
        "Integrated Amharic speech-to-text and Google Gemini AI to extract transaction data from voice messages and receipt images.",
        "Developed a Telegram bot for voice/text transactions, reminders, financial summaries, and weekly reviews.",
        "Built a React web dashboard and a Flutter mobile app with bank SMS transaction detection and offline support.",
        "Designed a multi-client NestJS, PostgreSQL, and Prisma backend with BullMQ and Redis background processing.",
      ],
      githubUrl: "https://github.com/Eyeyuel/muday",
    },
    {
      title: "TubeTapper — Telegram Media Downloader Bot",
      role: "Backend & Bot Developer",
      tier: "featured",
      status: "Not live yet (VPS pending)",
      techStack: [
        "Python",
        "Telegram Bot API",
        "Redis",
        "SQLite",
        "Docker",
        "FFmpeg",
        "yt-dlp",
        "ARQ",
      ],
      description:
        "Asynchronous Telegram bot for searching YouTube or submitting links to download audio and video in multiple formats/qualities with FFmpeg, yt-dlp, ARQ queues, and Dockerized workers.",
      highlights: [
        "Built background media download and processing pipelines with ARQ, Redis, FFmpeg, and yt-dlp.",
        "Implemented Telegram file identifier caching to eliminate duplicate processing and speed up delivery.",
        "Added live download progress updates, cancellation, error handling, and retry mechanisms.",
        "Packaged the bot and background workers with Docker, SQLite, and Redis.",
      ],
      githubUrl: "https://github.com/Eyeyuel/TubeTapper",
    },
    {
      title: "SmartSpend — Offline-First Personal Finance App",
      role: "Android Developer",
      tier: "featured",
      techStack: [
        "Kotlin",
        "Android",
        "Jetpack Compose",
        "Room",
        "SQLite",
        "Coroutines",
        "StateFlow",
        "Material 3",
      ],
      description:
        "Offline-first native Android finance app with automatic bank SMS parsing, reusable bank-specific parsers, local Room/SQLite persistence, and multi-period spending analytics.",
      highlights: [
        "Implemented automatic transaction detection by reading and parsing bank SMS notifications.",
        "Built reusable bank-specific parsers for amounts, currencies, balances, transaction types, and references.",
        "Created daily, weekly, monthly, and yearly spending dashboards using Jetpack Compose and Material 3.",
        "Managed local persistence and reactive state with Room, SQLite, Kotlin Coroutines, and StateFlow.",
      ],
      githubUrl: "https://github.com/Eyeyuel/SmartSpend",
    },
    {
      title: "Real Estate Payment Management System",
      role: "Full-Stack Developer",
      tier: "more",
      techStack: ["Next.js", "Node.js", "MySQL", "Tailwind CSS"],
      description:
        "Full-stack platform for managing real estate property payments, member workflows, authentication, and relational MySQL records.",
      highlights: [
        "Built secure Next.js API routes for payment tracking and member management.",
        "Designed and managed relational MySQL database tables and business workflows.",
      ],
      image: nestjsLogo,
    },
    {
      title: "Mekazino Inventory Management System",
      role: "Frontend Developer",
      tier: "more",
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Zustand",
      ],
      description:
        "Responsive inventory dashboard with search, filtering, analytics views, and REST API integration built with Next.js, shadcn/ui, and Zustand.",
      githubUrl: "https://github.com/Eyeyuel/inventory-app",
      image: mekazino,
    },
    {
      title: "Hirehub",
      role: "Full-Stack Developer",
      tier: "more",
      status: "In Progress",
      techStack: ["Next.js", "NestJS", "TypeScript"],
      description:
        "A job board and recruitment platform connecting employers with top talent, featuring real-time messaging and role-based dashboards.",
      githubUrl: "https://github.com/Eyeyuel",
    },
    {
      title: "Fitness",
      role: "Full-Stack Developer",
      tier: "more",
      status: "In Progress",
      techStack: ["Next.js", "NestJS", "TypeScript"],
      description:
        "A fitness management platform for gyms and trainers to assign clients, build workout schedules, and track member progress in one place.",
      githubUrl: "https://github.com/Eyeyuel",
    },
  ],

  education: {
    degree: "Bachelor of Science in Software Engineering",
    school: "Microlink Information Technology & Business College",
    period: "2011 EC – 2015 EC",
    gpa: "3.8 / 4.0",
  },

  certifications: [
    {
      name: "Computer Maintenance Certificate",
      issuer: "Shege Computer Training Center",
      details: "Hardware and System Support Fundamentals",
    },
  ],

  languages: [
    { name: "Amharic", proficiency: "Professional" },
    { name: "English", proficiency: "Professional" },
    { name: "Tigrinya", proficiency: "Professional" },
  ],

  interests: [
    "Artificial Intelligence",
    "Software & Game Development",
    "Robotics & Automation",
    "System Design",
    "Open-Source Technology",
  ],

  about: {
    paragraphs: [
      "Hello, I'm Eyuel!",
      "I'm a Full-Stack Developer with 3 years of experience building modern, scalable web and mobile applications using React, Next.js, NestJS, Node.js, and TypeScript. From Nx monorepo microservices and RabbitMQ/BullMQ workers to AI-powered voice/receipt pipelines and offline-first Kotlin Android apps, I enjoy turning complex ideas into clean, reliable software.",
      "I care deeply about system design, application security, and thoughtful user experiences. Whether collaborating with teams in production environments or building voice-first tools and Telegram bots on my own, I'm always learning and sharpening my craft.",
    ],
    funFacts: [
      "Football is something I always keep up with, especially my favorite teams.",
      "I like taking long solo walks right before sunset when the day is about to end.",
      "Good conversations and time with friends are something I truly value.",
      "I’m curious about different places and enjoy learning about new cultures.",
      "Movies and series are my go-to way to relax in my free time.",
      "I appreciate quiet moments that help me reset and think clearly.",
    ],
  },
};
