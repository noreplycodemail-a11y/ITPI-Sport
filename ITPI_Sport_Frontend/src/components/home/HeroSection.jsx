import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import heroBg from '../../assets/images/Hero_background_v2.webp';
import { LUCKNOW_MAP_URL } from '../../constants/contactLinks';

export default function HeroSection() {
  const tickerItems = [
    { prefix: 'Second ITPI National Sports Meet — ', highlight: '8th - 10th January 2027' },
    { prefix: 'Hosted by ITPI Uttar Pradesh Regional Chapter', highlight: null },
    { prefix: 'Venue — ', highlight: 'Lucknow, Uttar Pradesh' },
    { prefix: 'Muskuraiye, Aap Lucknow Mein Hain!', highlight: null },
    { prefix: '16 State Contingents Participating Across India', highlight: null },
    { prefix: 'Formal Sports: ', highlight: 'Cricket, Badminton, Table Tennis, Chess, Carrom' },
    { prefix: 'Informal Events: ', highlight: 'Golf, Tug of War, Sudoku, Marathon' },
  ];

  return (
    <>
      <div className="relative w-full flex flex-col justify-end lg:justify-center overflow-hidden bg-[#081A3A] text-white lg:h-[calc(100vh-138px)] min-h-[580px] xs:min-h-[620px] sm:min-h-[560px]">
      
      {/* ========================================================
          1. HERO BACKGROUND IMAGE & VIGNETTE (RESPONSIVE ALIGNMENT)
      ======================================================== */}
      <img
        src={heroBg}
        alt=""
        width={1600}
        height={893}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[82%_top] sm:object-[center_45%] pointer-events-none select-none"
      />

      {/* Responsive overlays: Soft readable scrim on mobile, natural glow on desktop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 sm:from-black/45 sm:to-black/20 pointer-events-none" />
      {/* Mobile bottom dark gradient so text placed at bottom has high contrast without hiding mascot's head */}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#081A3A] via-[#081A3A]/85 to-transparent sm:hidden pointer-events-none" />

      {/* ========================================================
          2. HERO CONTENT (CLEANLY SCALED FOR MOBILE & DESKTOP)
      ======================================================== */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto lg:mx-0 lg:ml-[3.5vw] px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col justify-end items-center lg:justify-center lg:items-start lg:w-[48%] lg:max-w-[620px] pt-20 pb-6 sm:py-8 mt-auto lg:my-auto">
        
        {/* Top Eyebrow Badge (Desktop only so mobile stays clean with larger fonts) */}
        <div className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-black/60 border border-white/25 backdrop-blur-md text-white text-xs font-bold uppercase tracking-[0.18em] mb-4 shadow-md max-w-full">
          <span>Institute of Town Planners, India • UP Lucknow Chapter</span>
        </div>

        {/* Sub-label */}
        <span className="block text-amber-300 font-extrabold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[11px] xs:text-xs font-sans mb-2 sm:mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          <span className="sm:hidden">ITPI NATIONAL SPORTS MEET 2027</span>
          <span className="hidden sm:inline">SECOND ITPI NATIONAL SPORTS MEET 2027</span>
        </span>

        {/* Main Hero Headline (Larger & bolder on phone view) */}
        <h1 className="font-sans tracking-tight leading-[1.15] sm:leading-[1.18] text-white max-w-[620px] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] px-1">
          <span className="block text-[24px] xs:text-[27px] sm:text-3xl md:text-4xl lg:text-[48px] font-black sm:whitespace-nowrap">
            Uniting Urban Planners Across India,
          </span>
          <span className="block mt-1.5 sm:mt-3 text-[16px] xs:text-[18px] sm:text-xl md:text-[24px] lg:text-[27px] xl:text-[30px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-100 sm:whitespace-nowrap drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            <span className="hidden sm:inline">Celebrating </span>Athletic Excellence &amp; Heritage
          </span>
        </h1>

        {/* Date & Location: Larger readable text on phone screens */}
        <div className="mt-4 sm:mt-6">
          {/* Mobile Single Combined Pill */}
          <div className="sm:hidden inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/65 border border-white/30 backdrop-blur-md text-white text-xs font-semibold shadow-md">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>8–10 Jan 2027</span>
            </div>
            <span className="text-white/40">•</span>
            <a
              href={LUCKNOW_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-amber-300 transition-colors"
              aria-label="View Lucknow on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>Lucknow, UP</span>
            </a>
          </div>

          {/* Desktop Dual Separate Pills */}
          <div className="hidden sm:flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/60 border border-white/30 backdrop-blur-md text-white text-xs font-semibold shadow-md">
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>8th – 10th January, 2027</span>
            </div>
            <a
              href={LUCKNOW_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/60 border border-white/30 backdrop-blur-md text-white text-xs font-semibold shadow-md hover:text-amber-300 transition-colors"
              aria-label="View Lucknow on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>Lucknow, Uttar Pradesh</span>
            </a>
          </div>
        </div>

        {/* Action CTA Buttons */}
        <div className="mt-4 sm:mt-7 flex flex-row flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-4 w-full">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#DC2626] to-[#B70D2B] hover:from-red-600 hover:to-red-700 text-white font-extrabold text-xs xs:text-[13px] sm:text-sm uppercase tracking-wider px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full shadow-xl shadow-black/80 hover:shadow-red-600/50 hover:-translate-y-0.5 transition-all text-center whitespace-nowrap shrink-0"
          >
            <span>Register State Contingent</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </Link>

        </div>
      </div>
      </div>

      {/* ========================================================
          3. MARQUEE TICKER (BELOW THE FOLD - VISIBLE ON SCROLL)
      ======================================================== */}
      <div className="relative z-20 w-full bg-[#081A3A] border-t-2 border-b-2 border-[#DC2626] overflow-hidden shadow-2xl py-2.5 sm:py-3">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
            <div key={index} className="flex items-center shrink-0">
              <span className="text-white font-semibold text-xs sm:text-sm tracking-wide flex items-center hover:text-amber-300 transition-colors">
                <span>{item.prefix}</span>
                {item.highlight && (
                  item.prefix === 'Venue — ' ? (
                    <a
                      href={LUCKNOW_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-md bg-[#DC2626] hover:bg-red-700 text-white font-extrabold text-xs shadow-xs transition-colors"
                    >
                      {item.highlight}
                    </a>
                  ) : (
                    <span className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-md bg-[#DC2626] text-white font-extrabold text-xs shadow-xs">
                      {item.highlight}
                    </span>
                  )
                )}
              </span>
              <span className="text-[#DC2626] mx-4 sm:mx-6 md:mx-8 text-xs drop-shadow-[0_0_8px_rgba(220,38,38,0.7)]">
                ◆
              </span>
            </div>
          ))}
        </div>
      </div>

    </>
  );
}
