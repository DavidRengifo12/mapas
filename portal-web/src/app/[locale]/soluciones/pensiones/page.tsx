'use client';

import { useTranslations } from 'next-intl';
import SolutionHero from '@/components/SolutionHero';
import SolutionStatsSection from '@/components/SolutionStatsSection';
import ChallengesSection from '@/components/ChallengesSection';
import ModulesSection from '@/components/ModulesSection';
import DifferentiatorsSection from '@/components/DifferentiatorsSection';
import { pensionesStats, pensionesChallenges, pensionesModules } from '@/data/pensiones';

export default function PensionesPage() {
  const t = useTranslations('solutions.pensiones');

  const translatedStats = pensionesStats.map((stat) => ({
    ...stat,
    value: t(stat.value),
    label: t(stat.label),
  }));

  const translatedChallenges = pensionesChallenges.map((ch) => ({
    ...ch,
    title: t(ch.title),
    description: t(ch.description),
  }));

  const translatedModules = pensionesModules.map((mod) => {
    const featuresKey = `${mod.id === 'mod-1' ? 'module1' : mod.id === 'mod-2' ? 'module2' : mod.id === 'mod-3' ? 'module3' : 'module4'}Features`;
    const featuresString = t(featuresKey);
    return {
      ...mod,
      title: t(mod.title),
      description: t(mod.description),
      features: featuresString.split('|'),
      stat: mod.stat
        ? { value: '', label: t(mod.stat.label) }
        : undefined,
      ctaText: mod.ctaText ? t(mod.ctaText) : undefined,
    };
  });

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
      <SolutionStatsSection stats={translatedStats} />
      <ChallengesSection
        title={t('challengesTitle')}
        subtitle={t('challengesSubtitle')}
        challenges={translatedChallenges}
      />
      <ModulesSection
        title={t('modulesTitle')}
        description={t('modulesDesc')}
        description2={t('modulesDesc2')}
        modules={translatedModules}
      />
      <DifferentiatorsSection
        title={t('diffTitle')}
        ctaText={t('diffCta')}
      />
    </>
  );
}
