export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  images?: string[];
  description: string;
  year: number;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  socials: { twitter?: string; linkedin?: string; instagram?: string };
}

export interface Service {
  icon: string; // React Icons component name
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}