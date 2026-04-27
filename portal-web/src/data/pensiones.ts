import type { ChallengeCard, ModuleCard, StatItem } from '@/types';

export const pensionesStats: StatItem[] = [
  {
    id: 'pstat-1',
    value: 'stat1Value',
    label: 'stat1Label',
    icon: 'Users',
  },
  {
    id: 'pstat-2',
    value: 'stat2Value',
    label: 'stat2Label',
    icon: 'Rocket',
  },
  {
    id: 'pstat-3',
    value: 'stat3Value',
    label: 'stat3Label',
    icon: 'Monitor',
  },
];

export const pensionesChallenges: ChallengeCard[] = [
  { id: 'ch-1', icon: 'Frown', title: 'challenge1Title', description: 'challenge1Desc' },
  { id: 'ch-2', icon: 'TrendingDown', title: 'challenge2Title', description: 'challenge2Desc' },
  { id: 'ch-3', icon: 'MonitorSmartphone', title: 'challenge3Title', description: 'challenge3Desc' },
  { id: 'ch-4', icon: 'Scale', title: 'challenge4Title', description: 'challenge4Desc' },
  { id: 'ch-5', icon: 'CreditCard', title: 'challenge5Title', description: 'challenge5Desc' },
  { id: 'ch-6', icon: 'UserPlus', title: 'challenge6Title', description: 'challenge6Desc' },
];

export const pensionesModules: ModuleCard[] = [
  {
    id: 'mod-1',
    icon: 'Shield',
    title: 'module1Title',
    description: 'module1Desc',
    features: [],
    stat: { value: '', label: 'module1Stat' },
    ctaText: 'module1Cta',
    ctaHref: '#',
  },
  {
    id: 'mod-2',
    icon: 'Smile',
    title: 'module2Title',
    description: 'module2Desc',
    features: [],
    ctaText: 'module2Cta',
    ctaHref: '#',
  },
  {
    id: 'mod-3',
    icon: 'PiggyBank',
    title: 'module3Title',
    description: 'module3Desc',
    features: [],
    stat: { value: '', label: 'module3Stat' },
    ctaText: 'module3Cta',
    ctaHref: '#',
  },
  {
    id: 'mod-4',
    icon: 'Wallet',
    title: 'module4Title',
    description: 'module4Desc',
    features: [],
    ctaText: 'module4Cta',
    ctaHref: '#',
  },
];
