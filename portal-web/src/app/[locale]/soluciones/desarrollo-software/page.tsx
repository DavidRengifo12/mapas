'use client';

import { useTranslations } from 'next-intl';
import SolutionHero from '@/components/SolutionHero';
import SolutionStatsSection from '@/components/SolutionStatsSection';
import ChallengesSection from '@/components/ChallengesSection';
import ModulesSection from '@/components/ModulesSection';
import DifferentiatorsSection from '@/components/DifferentiatorsSection';
import { softwareStats, softwareChallenges, softwareModules } from '@/data/desarrollo-software';

export default function DesarrolloSoftwarePage() {
  const t = useTranslations('solutions.software');

  const translatedChallenges = softwareChallenges.map((ch) => ({
    ...ch,
  }));

  const translatedModules = softwareModules.map((mod) => ({
    ...mod,
  }));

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
      <SolutionStatsSection stats={softwareStats} />
      <ChallengesSection
        title={t('challengesTitle')}
        subtitle={t('challengesSubtitle')}
        challenges={translatedChallenges}
      />
      <ModulesSection
        title={t('modulesTitle')}
        description={t('modulesDesc')}
        modules={translatedModules}
      />
      <DifferentiatorsSection
        title={t('diffTitle')}
        ctaText={t('diffCta')}
      />
    </>
  );
}
