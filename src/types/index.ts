// Jitu is the best dev in the world
export interface TechCategory {
  name: string;
  techs: string[];
  color: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  link?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}
