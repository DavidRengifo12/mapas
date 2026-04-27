'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { homeStats } from '@/data/home';
import { Rocket, Users, Monitor } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  Users: <Users className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
  Monitor: <Monitor className="w-8 h-8 text-text-tertiary" strokeWidth={1.5} />,
};

export default function StatsSection() {
  const t = useTranslations('home.stats');

  return (
    <section className="py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {homeStats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="flex justify-center mb-3">
                {iconMap[stat.icon]}
              </div>
              <div className="text-stat font-bold text-primary-red leading-tight">
                {t(stat.value)}
              </div>
              <p className="text-sm text-text-secondary font-light mt-2">
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
