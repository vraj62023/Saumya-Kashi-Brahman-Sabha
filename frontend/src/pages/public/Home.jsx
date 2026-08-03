import React from 'react';
import HeroSection from '../../components/home/HeroSection';
import Introduction from '../../components/home/Introduction';
import ManagementCarousel from '../../components/home/ManagementCarousel';
import GalleryPreview from '../../components/home/GalleryPreview';
import ContributionSection from '../../components/home/ContributionSection';
import DonateSection from '../../components/home/DonateSection';
import AboutPreview from '../../components/home/AboutPreview';
import ContactPreview from '../../components/home/ContactPreview';
import AartiTimingsParallax from '../../components/home/AartiTimingsParallax';
import ScrollReveal from '../../components/common/ScrollReveal';
import KnowSaumyaKashi from '../../components/home/KnowSaumyaKashi';

const Home = () => {
  return (
    <div className="flex flex-col gap-0 pb-5">
      {/* 1. Hero Slideshow banner (Full-bleed breakout) */}
      <HeroSection />

      {/* 2a. First block of content (Centered standard grid) */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:gap-10 pt-0 md:pt-0">

        <ScrollReveal>
          <AboutPreview />
        </ScrollReveal>
      </div>

      {/* 2b. Aarti & Darshan Timings Parallax Banner (Full-bleed breakout) */}
      <AartiTimingsParallax />
            {/* 3. First block of content (Centered standard grid) */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:gap-10 pt-0 md:pt-0">

        <ScrollReveal>
          <KnowSaumyaKashi />
        </ScrollReveal>

      </div>

      {/* 4. Second block of content (Centered standard grid) */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:gap-10">
        <ScrollReveal>
          <ManagementCarousel />
        </ScrollReveal>

        <ScrollReveal>
          <GalleryPreview />
        </ScrollReveal>

        <ScrollReveal>
          <ContributionSection />
        </ScrollReveal>

        <ScrollReveal>
          <DonateSection />
        </ScrollReveal>

        <ScrollReveal>
          <ContactPreview />
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Home;
