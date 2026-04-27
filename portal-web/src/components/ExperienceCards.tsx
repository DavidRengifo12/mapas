'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { experienceCards } from '@/data/home';
import {
  UserCheck,
  SmilePlus,
  HeartHandshake,
  CalendarCheck,
} from 'lucide-react';
import Card from './ui/Card';

const iconMap: Record<string, React.ReactNode> = {
  UserCheck: <UserCheck className="w-10 h-10" strokeWidth={1.5} />,
  SmilePlus: <SmilePlus className="w-10 h-10" strokeWidth={1.5} />,
  HeartHandshake: <HeartHandshake className="w-10 h-10" strokeWidth={1.5} />,
  CalendarCheck: <CalendarCheck className="w-10 h-10" strokeWidth={1.5} />,
};

export default function ExperienceCards() {
  const t = useTranslations('home.experience');

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-text-primary text-center mb-12 max-w-3xl mx-auto">
          {t('sectionTitle')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {experienceCards.map((card) => (
            <Card
              key={card.id}
              icon={iconMap[card.icon]}
              title={t(card.title)}
              description={t(card.description)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
