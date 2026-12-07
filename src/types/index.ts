export interface Post {
  id: number;
  date: string;
  modified?: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  featuredImage: MediaImage | null;
  categories: string[];
  categorySlugs: string[];
  tags: string[];
}

export interface MediaImage {
  url: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface Page {
  id: number;
  date: string;
  modified?: string;
  slug: string;
  title: string;
  content: string;
  featuredImage: MediaImage | null;
}

export interface MediaItem {
  id: number;
  title: string;
  url: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  mimeType: string;
}

export interface CategoryMap {
  [id: string]: {
    name: string;
    slug: string;
    count: number;
  };
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  author: {
    name: string;
    fullName: string;
    title: string;
    bio: string;
    email: string;
    phone: string[];
    social: {
      facebook: string;
      twitter: string;
      linkedin: string;
      instagram: string;
      whatsapp: string;
    };
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FocusArea {
  title: string;
  description: string;
  icon: string;
}

export interface TimelineEntry {
  title: string;
  organization: string;
  location?: string;
  period: string;
  description?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category?: string;
}

export interface Project {
  title: string;
  slug: string;
  description: string;
  image?: string;
  link?: string;
  period?: string;
}

export interface VisionPillar {
  title: string;
  icon: string;
}
