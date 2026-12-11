export type Language = 'en' | 'ur' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type ContrastMode = 'normal' | 'high';

export interface ProjectItem {
  id: number;
  titleKey: string;
  shortKey: string;
  fullKey: string;
  category: 'Infrastructure' | 'Energy' | 'Urban' | 'Water';
  location: string;
  year: string;
  image: string;
  stats?: {
    labelKey: string;
    value: string;
  };
}

export interface ServiceItem {
  id: number;
  titleKey: string;
  shortKey: string;
  fullKey: string;
  image: string;
  categoryKey: string;
  tags: string[];
  metrics: string;
}

export interface TestimonialItem {
  id: number;
  nameKey: string;
  roleKey: string;
  orgKey: string;
  quoteKey: string;
  image: string;
  rating: number;
}
