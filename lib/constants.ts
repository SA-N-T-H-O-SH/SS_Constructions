import { Project, TeamMember, Service, Testimonial, FAQItem } from '@/types';

export const projects: Project[] = [
  {
    id: 'karunakaran-residence',
    title: 'Karunakaran Residence',
    category: 'Residential Construction',
    location: 'Tamil Nadu, India',
    image: '/projects/karunakaran/IMG_20260617_185136.jpg',
    images: [
      '/projects/karunakaran/IMG_20260617_185136.jpg',
      '/projects/karunakaran/IMG_20260617_185614.jpg',
      '/projects/karunakaran/IMG_20260617_185148.jpg',
      '/projects/karunakaran/IMG_20260617_185444.jpg',
      '/projects/karunakaran/IMG_20260617_185502.jpg',
      '/projects/karunakaran/IMG_20260617_185522.jpg',
      '/projects/karunakaran/IMG_20260617_185625.jpg',
      '/projects/karunakaran/IMG_20260617_171239.jpg',
      '/projects/karunakaran/IMG_20260617_185151.jpg',
    ],
    description: 'A modern luxury duplex villa featuring custom geometric elevation stone cladding, cantilevered balcony design, premium interior finishes, double-height atrium, and integrated landscape wall washing lighting.',
    year: 2026,
  },
  {
    id: 'skyline-residence',
    title: 'Skyline Residence',
    category: 'Residential',
    location: 'New York, USA',
    image: 'https://picsum.photos/800/1000?random=10',
    description: 'A modern high-rise with sustainable design and energy-efficient building systems.',
    year: 2026,
  },
  {
    id: 'oceanic-tower',
    title: 'Oceanic Commercial Complex',
    category: 'Commercial',
    location: 'Miami, USA',
    image: 'https://picsum.photos/800/1000?random=11',
    description: 'Iconic waterfront commercial complex with state-of-the-art structural glass facade.',
    year: 2025,
  },
  {
    id: 'nordic-pavilion',
    title: 'Nordic Cultural Center',
    category: 'Cultural',
    location: 'Stockholm, Sweden',
    image: 'https://picsum.photos/800/1000?random=12',
    description: 'Minimalist museum and performance center inspired by organic natural geometry.',
    year: 2024,
  },
  {
    id: 'urban-oasis',
    title: 'Urban Oasis Mixed-Use',
    category: 'Mixed-Use',
    location: 'Tokyo, Japan',
    image: 'https://picsum.photos/800/1000?random=13',
    description: 'Vertical garden integrated living spaces and retail concourse.',
    year: 2026,
  },
  {
    id: 'glass-house',
    title: 'Glass House Villa',
    category: 'Residential',
    location: 'Los Angeles, USA',
    image: 'https://picsum.photos/800/1000?random=14',
    description: 'Transparent luxury living with panoramic hillside vistas and custom structural steel columns.',
    year: 2025,
  },
];

export const services: Service[] = [
  {
    icon: 'FiHome',
    title: 'Architectural Design',
    description: 'Concept to completion with innovative vision, customized for luxury residences and commercial spaces.',
    image: '/projects/karunakaran/IMG_20260617_185136.jpg',
  },
  {
    icon: 'FiLayers',
    title: 'Interior Design & Fitting',
    description: 'Luxurious, ergonomic interior spaces tailored to client aesthetics and functional lifestyle requirements.',
    image: '/projects/karunakaran/IMG_20260617_185444.jpg',
  },
  {
    icon: 'FiCompass',
    title: 'Turnkey Construction',
    description: 'Full-spectrum structural engineering, project management, and quality construction execution.',
    image: '/projects/karunakaran/IMG_20260617_171239.jpg',
  },
  {
    icon: 'FiPenTool',
    title: 'Landscape & Elevation',
    description: 'Harmonizing elevation architecture with outdoor lighting, green terraces, and perimeter entry design.',
    image: '/projects/karunakaran/IMG_20260617_185614.jpg',
  },
];

export const team: TeamMember[] = [
  {
    name: 'Alexander Pierce',
    role: 'Founder & CEO',
    image: 'https://picsum.photos/400/400?random=30',
    socials: { twitter: '#', linkedin: '#', instagram: '#' },
  },
  {
    name: 'Isabella Rossi',
    role: 'Lead Architect',
    image: 'https://picsum.photos/400/400?random=31',
    socials: { linkedin: '#', instagram: '#' },
  },
  {
    name: 'James Chen',
    role: 'Design Director',
    image: 'https://picsum.photos/400/400?random=32',
    socials: { twitter: '#', instagram: '#' },
  },
  {
    name: 'Olivia Müller',
    role: 'Urban Planner',
    image: 'https://picsum.photos/400/400?random=33',
    socials: { linkedin: '#' },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Emily Watson',
    role: 'CEO',
    company: 'Watson Developments',
    image: 'https://picsum.photos/200/200?random=40',
    quote: 'SS CONSTRUCTIONS & ARCHITECTS transformed our vision into an iconic landmark. Their attention to detail is unparalleled.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Stern',
    role: 'Director',
    company: 'Stern Properties',
    image: 'https://picsum.photos/200/200?random=41',
    quote: 'Working with this team was an absolute pleasure. The design exceeded our expectations.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sarah Kim',
    role: 'Founder',
    company: 'Kim Living',
    image: 'https://picsum.photos/200/200?random=42',
    quote: 'Innovative, sustainable, and breathtaking. They redefined modern living for us.',
    rating: 5,
  },
];

export const faqItems: FAQItem[] = [
  {
    question: 'What services do SS CONSTRUCTIONS & ARCHITECTS offer?',
    answer: 'We provide end-to-end services including Architectural Design, Structural Engineering, Turnkey Construction, Interior Design, and Landscape Elevation.',
  },
  {
    question: 'Where are your projects located?',
    answer: 'We undertake residential, commercial, and industrial construction projects across Tamil Nadu and neighboring states.',
  },
  {
    question: 'Can I view completed project sites like Karunakaran Residence?',
    answer: 'Yes! We encourage clients to schedule site visits to experience our construction quality and finishing standards in person.',
  },
  {
    question: 'Do you assist with building permits and plan approvals?',
    answer: 'Yes, our team handles complete plan approvals, structural stability certificates, and local authority permits.',
  },
];

export const stats = [
  { label: 'Years Experience', value: 25 },
  { label: 'Projects Completed', value: 340 },
  { label: 'Clients Worldwide', value: 180 },
  { label: 'Awards Won', value: 47 },
];