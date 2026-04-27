'use client';

import React from 'react';
import type { StatItem } from '@/types';
import { Rocket, Users, Monitor, CheckCircle, Palette } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  Users: <Users className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  Monitor: <Monitor className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  CheckCircle: <CheckCircle className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  Palette: <Palette className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
};

interface SolutionStatsSectionProps {
  stats: StatItem[];
}

export default function SolutionStatsSection({ stats }: SolutionStatsSectionProps) {
  return (
    <section className="py-16 bg-white border-b border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="flex justify-center mb-3">
                {iconMap[stat.icon] || iconMap.Rocket}
              </div>
              <div className="text-stat font-bold text-primary-red leading-tight">
                {stat.value}
              </div>
              <p className="text-sm text-text-secondary font-light mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
