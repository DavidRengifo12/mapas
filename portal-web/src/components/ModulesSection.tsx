'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { ModuleCard } from '@/types';
import {
  Shield,
  Smile,
  PiggyBank,
  Wallet,
  Code2,
  RefreshCw,
  Search,
  PenTool,
  Layers,
  ArrowRight,
} from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-10 h-10" strokeWidth={1.5} />,
  Smile: <Smile className="w-10 h-10" strokeWidth={1.5} />,
  PiggyBank: <PiggyBank className="w-10 h-10" strokeWidth={1.5} />,
  Wallet: <Wallet className="w-10 h-10" strokeWidth={1.5} />,
  Code2: <Code2 className="w-10 h-10" strokeWidth={1.5} />,
  RefreshCw: <RefreshCw className="w-10 h-10" strokeWidth={1.5} />,
  Search: <Search className="w-10 h-10" strokeWidth={1.5} />,
  PenTool: <PenTool className="w-10 h-10" strokeWidth={1.5} />,
  Layers: <Layers className="w-10 h-10" strokeWidth={1.5} />,
};

interface ModulesSectionProps {
  title: string;
  description: string;
  description2?: string;
  modules: ModuleCard[];
}

export default function ModulesSection({
  title,
  description,
  description2,
  modules,
}: ModulesSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4">
            {title}
          </h2>
          <p className="text-sm text-text-secondary font-light leading-relaxed mb-4">
            {description}
          </p>
          {description2 && (
            <p className="text-sm text-text-secondary leading-relaxed">
              <strong>{description2}</strong>
            </p>
          )}
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 2 },
          }}
          className="pb-14"
        >
          {modules.map((module) => (
            <SwiperSlide key={module.id}>
              <div className="bg-bg-light rounded-2xl border border-border-light p-8 h-full flex flex-col">
                <div className="text-text-primary mb-4">
                  {iconMap[module.icon] || iconMap.Shield}
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-3">
                  {module.title}
                </h3>
                <p className="text-sm text-text-secondary font-light leading-relaxed mb-4">
                  {module.description}
                </p>

                {module.features.length > 0 && (
                  <ul className="space-y-2 mb-6 flex-1">
                    {module.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-text-secondary font-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-red mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {module.stat && (
                  <div className="mb-4">
                    <p className="text-sm text-text-secondary font-light">
                      <span className="text-primary-red font-bold">
                        {module.stat.value}
                      </span>{' '}
                      {module.stat.label}
                    </p>
                  </div>
                )}

                {module.ctaText && (
                  <a
                    href={module.ctaHref || '#'}
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary-red hover:text-primary-red-dark transition-colors mt-auto"
                  >
                    {module.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
