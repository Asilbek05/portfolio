export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Skill {
  category: string;
  technologies: string[];
  icon?: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  dateRange: string;
  achievements: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
