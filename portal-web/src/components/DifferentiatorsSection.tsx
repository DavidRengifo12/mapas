import React from 'react';
import Button from './ui/Button';

interface DifferentiatorsSectionProps {
  title: string;
  ctaText: string;
}

export default function DifferentiatorsSection({
  title,
  ctaText,
}: DifferentiatorsSectionProps) {
  return (
    <section className="py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm text-text-secondary font-light leading-relaxed mb-8">
            {title}
          </p>
          <Button variant="secondary" size="md" href="#">
            {ctaText}
          </Button>
        </div>
      </div>
    </section>
  );
}
