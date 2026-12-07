import type { SiteConfig, NavItem, FocusArea, VisionPillar } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Daniel Uwadia',
  title: 'Daniel Uwadia — Global Policy Advocate & Development Strategist',
  description:
    'Global policy advocate and development strategist working at the intersection of sustainable development, circular economy, and international investment partnerships.',
  url: 'https://danieluwadia.com',
  author: {
    name: 'Daniel Uwadia',
    fullName: 'Daniel O. Uwadia',
    title: 'Global Policy Advocate & Development Strategist',
    bio: 'A youth development expert, life coach and mentor.',
    email: 'daniel@danieluwadia.com',
    phone: ['+234 703 506 2177', '+234 816 052 4604'],
    social: {
      facebook: 'https://www.facebook.com/Dr.skiski',
      twitter: 'https://twitter.com/Docskiski',
      linkedin: 'https://www.linkedin.com/in/hon-daniel-uwadia-77a979112',
      instagram: 'https://www.instagram.com/docskiski/',
      whatsapp: 'https://wa.me/2347035062177',
    },
  },
};

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Vision 2028', href: '/vision-2028' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const focusAreas: FocusArea[] = [
  {
    title: 'Sustainable Development',
    description:
      'Advancing policy and partnerships that support climate resilience, sustainable infrastructure, and inclusive economic growth.',
    icon: 'leaf',
  },
  {
    title: 'Global Partnerships',
    description:
      'Building strategic relationships between governments, development institutions, and private sector actors to unlock opportunities for Africa.',
    icon: 'globe',
  },
  {
    title: 'Circular Economy',
    description:
      'Promoting resource-efficient systems and sustainable production models that reduce waste and support long-term economic resilience.',
    icon: 'recycle',
  },
  {
    title: 'Youth Leadership',
    description:
      'Supporting youth engagement in governance, policy dialogue, and international development initiatives.',
    icon: 'users',
  },
];

export const visionPillars: VisionPillar[] = [
  { title: 'Policy Creation', icon: 'scroll' },
  { title: 'Agriculture', icon: 'sprout' },
  { title: 'Job Creation', icon: 'briefcase' },
  { title: 'Health Care', icon: 'heart-pulse' },
  { title: 'Education', icon: 'graduation-cap' },
  { title: 'Security', icon: 'shield' },
  { title: 'Social Amenities', icon: 'home' },
];

export const emails = {
  primary: 'daniel@danieluwadia.com',
  secondary: 'danosayi322@gmail.com',
};
