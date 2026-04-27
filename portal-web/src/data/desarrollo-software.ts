import type { ChallengeCard, ModuleCard, StatItem } from '@/types';

export const softwareStats: StatItem[] = [
  {
    id: 'sstat-1',
    value: '+200',
    label: 'projects delivered',
    icon: 'CheckCircle',
  },
  {
    id: 'sstat-2',
    value: '+40',
    label: 'years of experience',
    icon: 'Rocket',
  },
  {
    id: 'sstat-3',
    value: '+500',
    label: 'specialized developers',
    icon: 'Users',
  },
];

export const softwareChallenges: ChallengeCard[] = [
  { id: 'sch-1', icon: 'Layers', title: 'Legacy systems', description: 'Outdated technology that limits growth and innovation.' },
  { id: 'sch-2', icon: 'GitBranch', title: 'Complex integration', description: 'Connecting multiple systems that don\'t communicate with each other.' },
  { id: 'sch-3', icon: 'Lock', title: 'Security', description: 'Protecting sensitive data in an increasingly complex digital environment.' },
  { id: 'sch-4', icon: 'Gauge', title: 'Scalability', description: 'Systems that grow with your business without losing performance.' },
  { id: 'sch-5', icon: 'Clock', title: 'Time to market', description: 'Reducing development and deployment times.' },
  { id: 'sch-6', icon: 'LineChart', title: 'Data analytics', description: 'Transforming data into actionable business insights.' },
];

export const softwareModules: ModuleCard[] = [
  {
    id: 'smod-1',
    icon: 'Code2',
    title: 'Custom development',
    description: 'We build tailor-made software solutions using cutting-edge technologies.',
    features: [
      'Full-stack web application development',
      'Mobile application development',
      'API design and integration',
      'Cloud-native architectures',
    ],
    ctaText: 'Learn more about custom development',
    ctaHref: '#',
  },
  {
    id: 'smod-2',
    icon: 'RefreshCw',
    title: 'Modernization',
    description: 'We transform legacy systems into modern, scalable platforms.',
    features: [
      'Legacy system migration',
      'Cloud migration strategies',
      'Microservices architecture',
      'DevOps implementation',
    ],
    ctaText: 'Learn more about modernization',
    ctaHref: '#',
  },
  {
    id: 'smod-3',
    icon: 'Shield',
    title: 'Quality assurance',
    description: 'We ensure your software meets the highest quality standards.',
    features: [
      'Automated testing frameworks',
      'Performance testing',
      'Security testing',
      'Continuous integration/delivery',
    ],
    ctaText: 'Learn more about QA',
    ctaHref: '#',
  },
];
