'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { homeSolutions } from '@/data/home';
import { Building2, Code2, Palette, ArrowRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-10 h-10" strokeWidth={1.5} />,
  Code2: <Code2 className="w-10 h-10" strokeWidth={1.5} />,
  Palette: <Palette className="w-10 h-10" strokeWidth={1.5} />,
};

export default function SolutionsSlider() {
  const t = useTranslations('home.solutions');

  return (
    <section id="solutions" className="py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4">
            {t('sectionTitle')}
          </h2>
          <p className="text-sm text-text-secondary font-light max-w-2xl mx-auto">
            {t('sectionDesc')}
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14"
        >
          {homeSolutions.map((solution) => (
            <SwiperSlide key={solution.id}>
              <div className="bg-white rounded-2xl border border-border-light p-8 h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-primary-red mb-6">
                  {iconMap[solution.icon]}
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-3">
                  {t(solution.title)}
                </h3>
                <p className="text-sm text-text-secondary font-light leading-relaxed mb-6 flex-1">
                  {t(solution.description)}
                </p>
                <a
                  href={solution.href}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary-red hover:text-primary-red-dark transition-colors"
                >
                  {t('sectionDesc').includes('Soluciones') ? 'Conocer más' : 'Learn more'}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
