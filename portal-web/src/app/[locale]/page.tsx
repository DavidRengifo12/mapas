import HeroSection from '@/components/HeroSection';
import ExperienceCards from '@/components/ExperienceCards';
import StatsSection from '@/components/StatsSection';
import CertificationsSection from '@/components/CertificationsSection';
import SolutionsSlider from '@/components/SolutionsSlider';
import FAQSection from '@/components/FAQSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExperienceCards />
      <StatsSection />
      <CertificationsSection />
      <SolutionsSlider />
      <FAQSection />
    </>
  );
}
