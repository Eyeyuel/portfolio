import { StaticImageData } from "next/image";

export interface PersonalInfo {
  name: string;
  title: string;
  shortRole: string;
  heroHighlight: string;
  heroBio: string;
  currentlyWorkingOn: string;
  summary: string;
  photo: StaticImageData;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  telegram: string;
  telegramHandle: string;
  instagram: string;
  instagramHandle: string;
  portfolio: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  category: "primary" | "additional";
  highlights: string[];
}

export interface Project {
  title: string;
  role?: string;
  tier: "featured" | "more";
  status?: string;
  techStack: string[];
  description: string;
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: StaticImageData;
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  gpa: string;
}

export interface Certification {
  name: string;
  issuer: string;
  details: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface AboutInfo {
  paragraphs: string[];
  funFacts: string[];
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string | string[];
  skills: SkillCategory[];
  softSkills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education;
  certifications: Certification[];
  languages: Language[];
  interests: string[];
  about: AboutInfo;
}
