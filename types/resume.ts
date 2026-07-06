import { StaticImageData } from "next/image";

export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  photo: StaticImageData;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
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
  highlights: string[];
}

export interface Project {
  title: string;
  role?: string;
  techStack: string[];
  description: string;
  highlights?: string[];
}

export interface Education {
  degree: string;
  school: string;
  gpa: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education;
  languages: Language[];
  interests: string[];
}
