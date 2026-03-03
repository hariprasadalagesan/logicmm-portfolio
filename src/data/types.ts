// TypeScript interfaces for portfolio data

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  cvLink: string;
  shortBio: string;
  fullBio: string;
  expertise: string[];
  tools: string[];
  availableForWork: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  current: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
  featured: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: 'plc' | 'hmi' | 'programming' | 'tools' | 'communication';
  level?: number;
}

export interface Testimonial {
  id: string;
  client: string;
  company: string;
  quote: string;
  rating: number;
}

export interface NavLink {
  label: string;
  href: string;
}
