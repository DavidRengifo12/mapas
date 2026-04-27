import type { ExperienceCardData, StatItem, Certification, SolutionCard, FAQItem } from '@/types';

export const experienceCards: ExperienceCardData[] = [
  {
    id: 'exp-1',
    icon: 'UserCheck',
    title: 'card1Title',
    description: 'card1Desc',
  },
  {
    id: 'exp-2',
    icon: 'SmilePlus',
    title: 'card2Title',
    description: 'card2Desc',
  },
  {
    id: 'exp-3',
    icon: 'HeartHandshake',
    title: 'card3Title',
    description: 'card3Desc',
  },
  {
    id: 'exp-4',
    icon: 'CalendarCheck',
    title: 'card4Title',
    description: 'card4Desc',
  },
];

export const homeStats: StatItem[] = [
  {
    id: 'stat-1',
    value: 'stat1Value',
    label: 'stat1Label',
    icon: 'Rocket',
  },
  {
    id: 'stat-2',
    value: 'stat2Value',
    label: 'stat2Label',
    icon: 'Rocket',
  },
  {
    id: 'stat-3',
    value: 'stat3Value',
    label: 'stat3Label',
    icon: 'Users',
  },
  {
    id: 'stat-4',
    value: 'stat4Value',
    label: 'stat4Label',
    icon: 'Monitor',
  },
];

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    name: 'iso27001',
    icon: 'Shield',
  },
  {
    id: 'cert-2',
    name: 'isae3402',
    icon: 'ShieldCheck',
  },
  {
    id: 'cert-3',
    name: 'iso9001',
    icon: 'Award',
  },
];

export const homeSolutions: SolutionCard[] = [
  {
    id: 'sol-1',
    icon: 'Building2',
    title: 'pensiones',
    description: 'pensionesDesc',
    href: '/soluciones/pensiones',
  },
  {
    id: 'sol-2',
    icon: 'Code2',
    title: 'software',
    description: 'softwareDesc',
    href: '/soluciones/desarrollo-software',
  },
  {
    id: 'sol-3',
    icon: 'Palette',
    title: 'uxui',
    description: 'uxuiDesc',
    href: '/soluciones/diseno-ux-ui',
  },
];

export const homeFAQs: FAQItem[] = [
  { id: 'faq-1', question: 'q1', answer: 'a1' },
  { id: 'faq-2', question: 'q2', answer: 'a2' },
  { id: 'faq-3', question: 'q3', answer: 'a3' },
  { id: 'faq-4', question: 'q4', answer: 'a4' },
  { id: 'faq-5', question: 'q5', answer: 'a5' },
];
