import React from 'react';
import { useTranslations } from 'next-intl';
import { Linkedin, Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Logo + Mission */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect width="36" height="36" rx="8" fill="white" />
                <text
                  x="18"
                  y="24"
                  textAnchor="middle"
                  fill="#1D2939"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Montserrat"
                >
                  H
                </text>
              </svg>
              <span className="text-lg font-bold tracking-tight">Heinsohn</span>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t('mission')}
            </p>
          </div>

          {/* Column 2: Soluciones */}
          <div>
            <h4 className="text-base font-bold mb-4">{t('solutionsTitle')}</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('digitalTransformation')}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('hrPayroll')}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Compañía */}
          <div>
            <h4 className="text-base font-bold mb-4">{t('companyTitle')}</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('home')}
                </a>
              </li>
              <li>
                <a
                  href="/#experience"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('experience')}
                </a>
              </li>
              <li>
                <a
                  href="/#solutions"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('solutions')}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors font-light"
                >
                  {t('articles')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social icons */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-500 font-light">{t('copyright')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
