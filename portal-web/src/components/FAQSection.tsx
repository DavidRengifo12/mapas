'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { homeFAQs } from '@/data/home';
import AccordionItem from './ui/AccordionItem';

export default function FAQSection() {
  const t = useTranslations('home.faq');

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-text-primary text-center mb-12">
          {t('sectionTitle')}
        </h2>

        <div className="divide-y divide-border-light border-t border-border-light">
          {homeFAQs.map((faq, index) => (
            <AccordionItem
              key={faq.id}
              question={t(faq.question)}
              answer={t(faq.answer)}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
