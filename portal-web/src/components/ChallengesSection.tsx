'use client';

import React from 'react';
import type { ChallengeCard as ChallengeCardType } from '@/types';
import {
  Frown,
  TrendingDown,
  MonitorSmartphone,
  Scale,
  CreditCard,
  UserPlus,
  Layers,
  GitBranch,
  Lock,
  Gauge,
  Clock,
  LineChart,
  MousePointer,
  Accessibility,
  Smartphone,
  Puzzle,
  Target,
  Heart,
} from 'lucide-react';
import Card from './ui/Card';

const iconMap: Record<string, React.ReactNode> = {
  Frown: <Frown className="w-10 h-10" strokeWidth={1.5} />,
  TrendingDown: <TrendingDown className="w-10 h-10" strokeWidth={1.5} />,
  MonitorSmartphone: <MonitorSmartphone className="w-10 h-10" strokeWidth={1.5} />,
  Scale: <Scale className="w-10 h-10" strokeWidth={1.5} />,
  CreditCard: <CreditCard className="w-10 h-10" strokeWidth={1.5} />,
  UserPlus: <UserPlus className="w-10 h-10" strokeWidth={1.5} />,
  Layers: <Layers className="w-10 h-10" strokeWidth={1.5} />,
  GitBranch: <GitBranch className="w-10 h-10" strokeWidth={1.5} />,
  Lock: <Lock className="w-10 h-10" strokeWidth={1.5} />,
  Gauge: <Gauge className="w-10 h-10" strokeWidth={1.5} />,
  Clock: <Clock className="w-10 h-10" strokeWidth={1.5} />,
  LineChart: <LineChart className="w-10 h-10" strokeWidth={1.5} />,
  MousePointer: <MousePointer className="w-10 h-10" strokeWidth={1.5} />,
  Accessibility: <Accessibility className="w-10 h-10" strokeWidth={1.5} />,
  Smartphone: <Smartphone className="w-10 h-10" strokeWidth={1.5} />,
  Puzzle: <Puzzle className="w-10 h-10" strokeWidth={1.5} />,
  Target: <Target className="w-10 h-10" strokeWidth={1.5} />,
  Heart: <Heart className="w-10 h-10" strokeWidth={1.5} />,
};

interface ChallengesSectionProps {
  title: string;
  subtitle: string;
  challenges: ChallengeCardType[];
}

export default function ChallengesSection({
  title,
  subtitle,
  challenges,
}: ChallengesSectionProps) {
  return (
    <section className="py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4">
            {title}
          </h2>
          <p className="text-sm text-text-secondary font-light leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {challenges.map((challenge) => (
            <Card
              key={challenge.id}
              icon={iconMap[challenge.icon] || iconMap.Target}
              title={challenge.title}
              description={challenge.description}
              className="text-center"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
