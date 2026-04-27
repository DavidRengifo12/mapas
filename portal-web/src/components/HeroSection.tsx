'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

export default function HeroSection() {
  const t = useTranslations('home.hero');

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Background image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1440&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-xl">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl">
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight mb-4">
              {t('title')}
            </h1>
            <p className="text-sm text-text-secondary font-light leading-relaxed mb-8">
              {t('description')}
            </p>
            <Button
              variant="primary"
              size="md"
              href="#solutions"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              {t('cta')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
