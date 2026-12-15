import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ItpiLucknowSection from '../components/home/ItpiLucknowSection';
import MascotPlanveerSection from '../components/home/MascotPlanveerSection';
import LeadershipMessagesSection from '../components/home/LeadershipMessagesSection';
import SportsGridSection from '../components/home/SportsGridSection';
import ScheduleTimelineSection from '../components/home/ScheduleTimelineSection';
import ExperienceLucknowSection from '../components/home/ExperienceLucknowSection';
import HotelRamadaSection from '../components/home/HotelRamadaSection';
import GalleryPreviewSection from '../components/home/GalleryPreviewSection';
import PublicationsSection from '../components/home/PublicationsSection';
import LatestBlogSection from '../components/home/LatestBlogSection';
import ChampionshipGuidelinesSection from '../components/home/ChampionshipGuidelinesSection';
import ContingentsCounterSection from '../components/home/ContingentsCounterSection';
import RegistrationCtaSection from '../components/home/RegistrationCtaSection';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function HomePage() {
  return (
    <div className="w-full bg-white text-slate-900">
      {/* 1. HERO SECTION WITH CINEMATIC MASCOT BANNER & MARQUEE TICKER */}
      <HeroSection />

      {/* 2. UNIFIED ABOUT ITPI & 2ND NATIONAL SPORTS MEET 2027 SECTION */}
      <AboutSection />

      {/* 3. MEET "PLANVEER" MASCOT */}
      <MascotPlanveerSection />

      
      {/* 2B. ITPI UTTAR PRADESH REGIONAL CHAPTER & HOST CITY */}
      <ItpiLucknowSection />


      {/* 4. LEADERSHIP WELCOME NOTES (CHAIRMAN & SECRETARY) */}
      <LeadershipMessagesSection />

      {/* 5. SPORTS DISCIPLINES & RULES */}
      <SportsGridSection />

      {/* 6. PROPOSED 3-DAY ITINERARY (3-COLUMN CARDS) */}
      <ScheduleTimelineSection />

      {/* 7. EXPERIENCE LUCKNOW (HERITAGE, KATHAK & AWADHI CUISINE) */}
      <ExperienceLucknowSection />

      {/* 7B. OFFICIAL ACCOMMODATION: HOTEL RAMADA (BROCHURE PAGE 7) */}
      <HotelRamadaSection showCta />

      {/* 8. PHOTO GALLERY PREVIEW */}
      <GalleryPreviewSection />

      {/* 9. OFFICIAL PUBLICATIONS & RESOURCES */}
      <PublicationsSection />

      
      {/* 9. CHAMPIONSHIP GUIDELINES, FEES & BANK DETAILS */}
      {/* <ChampionshipGuidelinesSection /> */}

      {/* 10. 16 STATE CONTINGENTS COUNTER */}
      {/* <ContingentsCounterSection /> */}

      {/* 11. QUICK REGISTRATION & NOMINATION HUB CTA */}
      <RegistrationCtaSection />
      {/* 8. LATEST NEWS & BLOG ARTICLES */}
      <LatestBlogSection />


      {/* 12. HERITAGE SKYLINE CTA SECTION */}
      <HeritageCtaSection />
    </div>
  );
}
