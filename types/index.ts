export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  category: 'fullstack' | 'frontend' | 'dashboard';
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  proficiency: number;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface NavItem {
  name: string;
  href: string;
  icon?: string;
}

