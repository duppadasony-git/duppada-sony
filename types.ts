export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Skill {
  category: string;
  technologies: string[];
}

export interface Experience {
  title: string;
  company: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Project {
  title: string;
  description: string[];
  githubLink?: string;
}