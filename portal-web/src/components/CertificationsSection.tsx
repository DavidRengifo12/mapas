'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { certifications } from '@/data/home';
import { Shield, ShieldCheck, Award } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-12 h-12" strokeWidth={1.5} />,
  ShieldCheck: <ShieldCheck className="w-12 h-12" strokeWidth={1.5} />,
  Award: <Award className="w-12 h-12" strokeWidth={1.5} />,
};

export default function CertificationsSection() {
  const t = useTranslations('home.certifications');

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-text-primary text-center mb-12">
          {t('sectionTitle')}
        </h2>

        <div className="flex flex-wrap justify-center gap-12">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-24 h-24 rounded-full border-2 border-border-light flex items-center justify-center text-text-tertiary group-hover:border-primary-red group-hover:text-primary-red transition-all duration-300">
                {iconMap[cert.icon]}
              </div>
              <span className="text-sm font-bold text-text-primary">
                {t(cert.name)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
