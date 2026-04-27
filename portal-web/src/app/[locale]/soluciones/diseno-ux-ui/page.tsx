'use client';

import { useTranslations } from 'next-intl';
import SolutionHero from '@/components/SolutionHero';
import SolutionStatsSection from '@/components/SolutionStatsSection';
import ChallengesSection from '@/components/ChallengesSection';
import ModulesSection from '@/components/ModulesSection';
import DifferentiatorsSection from '@/components/DifferentiatorsSection';
import { uxuiStats, uxuiChallenges, uxuiModules } from '@/data/diseno-ux-ui';

export default function DisenoUxUiPage() {
  const t = useTranslations('solutions.uxui');

  return (
    <>
      <SolutionHero
        breadcrumb={t('breadcrumb')}
        statsLabel={t('statsLabel')}
        title={t('title')}
        description={t('description')}
        ctaText={t('cta')}
        ctaHref="#"
      />
      <SolutionStatsSection stats={uxuiStats} />
      <ChallengesSection
        title={t('challengesTitle')}
        subtitle={t('challengesSubtitle')}
        challenges={uxuiChallenges}
      />
      <ModulesSection
        title={t('modulesTitle')}
        description={t('modulesDesc')}
        modules={uxuiModules}
      />
      <DifferentiatorsSection
        title={t('diffTitle')}
        ctaText={t('diffCta')}
      />
    </>
  );
}
