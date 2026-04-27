import type { ChallengeCard, ModuleCard, StatItem } from '@/types';

export const uxuiStats: StatItem[] = [
  {
    id: 'ustat-1',
    value: '+100',
    label: 'products designed',
    icon: 'Palette',
  },
  {
    id: 'ustat-2',
    value: '+40',
    label: 'years of experience',
    icon: 'Rocket',
  },
  {
    id: 'ustat-3',
    value: '+50',
    label: 'specialized designers',
    icon: 'Users',
  },
];

export const uxuiChallenges: ChallengeCard[] = [
  { id: 'uch-1', icon: 'MousePointer', title: 'Low adoption', description: 'Users abandon products due to poor design experiences.' },
  { id: 'uch-2', icon: 'Accessibility', title: 'Accessibility', description: 'Ensuring products are usable by everyone, regardless of ability.' },
  { id: 'uch-3', icon: 'Smartphone', title: 'Multi-platform', description: 'Consistent experience across web, mobile, and tablet.' },
  { id: 'uch-4', icon: 'Puzzle', title: 'Complexity', description: 'Transforming complex processes into simple, intuitive interfaces.' },
  { id: 'uch-5', icon: 'Target', title: 'Conversion', description: 'Optimizing interfaces to increase conversion rates.' },
  { id: 'uch-6', icon: 'Heart', title: 'User satisfaction', description: 'Creating experiences that delight and retain users.' },
];

export const uxuiModules: ModuleCard[] = [
  {
    id: 'umod-1',
    icon: 'Search',
    title: 'UX Research',
    description: 'We understand your users through rigorous research methods.',
    features: [
      'User interviews and surveys',
      'Usability testing',
      'Competitor analysis',
      'Journey mapping',
    ],
    ctaText: 'Learn more about UX research',
    ctaHref: '#',
  },
  {
    id: 'umod-2',
    icon: 'PenTool',
    title: 'UI Design',
    description: 'We create beautiful and functional interfaces that users love.',
    features: [
      'Design systems and component libraries',
      'Responsive and adaptive design',
      'Prototyping and interaction design',
      'Visual branding and identity',
    ],
    ctaText: 'Learn more about UI design',
    ctaHref: '#',
  },
  {
    id: 'umod-3',
    icon: 'Layers',
    title: 'Product Design',
    description: 'We design complete digital products from concept to launch.',
    features: [
      'Product strategy and roadmap',
      'Information architecture',
      'Wireframing and rapid prototyping',
      'Design validation and iteration',
    ],
    ctaText: 'Learn more about product design',
    ctaHref: '#',
  },
];
