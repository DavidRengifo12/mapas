'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

interface SolutionHeroProps {
  breadcrumb: string;
  statsLabel: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export default function SolutionHero({
  breadcrumb,
  statsLabel,
  title,
  description,
  ctaText,
  ctaHref,
}: SolutionHeroProps) {
  return (
    <section className="relative pt-28 pb-20 overflow-hidden bg-bg-light">
      {/* Decorative geometric circles */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] opacity-10">
        <div className="absolute top-0 right-0 w-80 h-80 border-2 border-accent-gold rounded-full" />
        <div className="absolute top-12 right-12 w-56 h-56 border-2 border-accent-gold rounded-full" />
        <div className="absolute top-24 right-24 w-32 h-32 border-2 border-accent-gold rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="text-xs text-text-tertiary font-light mb-4">
          {breadcrumb}
        </div>

        {/* Stats label */}
        <div className="text-sm text-primary-red font-bold mb-4">
          {statsLabel}
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl lg:text-3xl font-bold text-text-primary leading-tight mb-6 max-w-3xl">
          {title}
        </h1>

        {/* Description */}
        <p className="text-sm text-text-secondary font-light leading-relaxed max-w-3xl mb-8">
          {description}
        </p>

        {/* CTA */}
        <Button
          variant="secondary"
          size="md"
          href={ctaHref}
          icon={<ArrowRight className="w-5 h-5" />}
        >
          {ctaText}
        </Button>
      </div>
    </section>
  );
}
