export interface NavItem {
  label: string;
  href: string;
}

export interface HeroData {
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage?: string;
}

export interface ExperienceCardData {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface Certification {
  id: string;
  name: string;
  icon: string;
}

export interface SolutionCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  features?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ChallengeCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ModuleCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  stat?: {
    value: string;
    label: string;
  };
  ctaText?: string;
  ctaHref?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface SolutionPageData {
  slug: string;
  theme: string;
  hero: {
    breadcrumbs: string[];
    stats: string;
    title: string;
    description: string;
    ctaText: string;
    ctaHref: string;
  };
  statsSection: StatItem[];
  challenges: {
    title: string;
    subtitle: string;
    items: ChallengeCard[];
  };
  modules: {
    title: string;
    description: string;
    items: ModuleCard[];
  };
  differentiators: {
    title: string;
    description: string;
    ctaText: string;
    features: string[];
  };
}

export interface HomePageData {
  hero: HeroData;
  experience: ExperienceCardData[];
  stats: StatItem[];
  certifications: Certification[];
  solutions: SolutionCard[];
  faqs: FAQItem[];
}
