import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, MapPin, Award, Users, Globe, ExternalLink, 
  ArrowRight, ShieldCheck, Compass, Trophy, Heart, Target,
  Calendar, CheckCircle2, ChevronRight
} from 'lucide-react';
import itpiHqImg from '../../assets/images/itpi_hq_building_hd.webp';
import { EVENT_DETAILS } from '../../data/eventData';

export default function AboutSection() {
  const highlights = [
    {
      icon: Award,
      title: 'Founded in 1947 / 1951',
      desc: 'Formed on the lines of the Royal Town Planning Institute, London; registered under Societies Registration Act XXI of 1860.',
    },
    {
      icon: Users,
      title: '26+ State & Regional Chapters',
      desc: 'Uniting over 5,000+ certified urban, regional, transport, and environmental planners across all Indian states.',
    },
    {
      icon: ShieldCheck,
      title: 'U.P. Regional Chapter (Host)',
      desc: 'ITPI UPRC proudly hosts the 2nd National Sports Meet in Lucknow under the theme "Same Spirit, Different Fields".',
    },
  ];

  const objectives = [
    {
      icon: Trophy,
      title: 'Fitness & Sportsmanship',
      desc: 'Encouraging health, active lifestyle, and balanced well-being within the urban planning fraternity.',
      accent: 'border-red-200 bg-red-50 text-[#DC2626]',
    },
    {
      icon: Users,
      title: 'Pan-India Fellowship',
      desc: 'Creating lasting bonds, professional exchange, and fraternal solidarity among 16 visiting state delegations.',
      accent: 'border-blue-200 bg-blue-50 text-[#0F3D8C]',
    },
    {
      icon: Heart,
      title: 'Lucknow Cultural Heritage',
      desc: 'Experiencing the grace, Nawabi tehzeeb, Awadhi cuisine, and architectural wonder of Lucknow.',
      accent: 'border-amber-200 bg-amber-50 text-amber-600',
    },
    {
      icon: Target,
      title: 'Inclusive Participation',
      desc: 'Featuring competitive trophies and informal events for men, women, veterans, and visiting delegates.',
      accent: 'border-emerald-200 bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <section id="about-itpi" className="relative w-full bg-white text-slate-900 py-10 sm:py-12 border-b-2 border-slate-300 overflow-hidden font-sans">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-50/50 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
            1. SECTION TOP HEADER (Unified ITPI + National Meet)
        ======================================================== */}
        <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0F3D8C] text-xs font-bold uppercase tracking-widest shadow-2xs">
            <Building2 className="w-3.5 h-3.5 text-[#DC2626]" />
            <span> National Sports Meet 2027</span>
          </div>

          <h2 className="mt-3 font-sans text-2xl sm:text-4xl lg:text-[46px] font-black text-slate-900 tracking-tight leading-tight">
            About ITPI &amp; Second National Sports Meet
          </h2>

          <div className="h-1.5 w-24 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] rounded-full mt-3.5 mb-2.5" />

          {/* Combined Motto & Tagline */}
          <p className="text-xs sm:text-sm font-extrabold text-[#0F3D8C] tracking-wider uppercase">
            PLAY | CONNECT | PLAN A BETTER TOMORROW &bull; <span className="text-[#DC2626]">"SAME SPIRIT, DIFFERENT FIELDS"</span>
          </p>
          <p className="text-slate-500 text-xs sm:text-sm font-semibold tracking-wider uppercase mt-1">
            Pioneering Spatial Planning &amp; Fraternal Athletic Excellence Since 1947
          </p>
        </div>

        {/* ========================================================
            2. UPPER GRID: Left HQ Card & Right Origin Story
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center mb-8 sm:mb-10">
          
          {/* LEFT COLUMN: ITPI HQ Building Photo with Architectural Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[420px] rounded-xl bg-gradient-to-b from-slate-100 to-white p-3.5 sm:p-4 shadow-xl border border-slate-200 group">
              
              {/* Image Container */}
              <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-slate-900 shadow-inner">
                <img
                  src={itpiHqImg}
                  alt="ITPI HQ Building, New Delhi"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-3 left-3 bg-slate-950/75 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                  <Building2 className="w-3 h-3 text-amber-400" />
                  <span>National Headquarters</span>
                </div>

                {/* Bottom Overlay Gradient & Caption */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                  <div className="flex items-center gap-1.5 text-amber-400 text-[11px] font-bold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>I.P. Estate, Ring Road, New Delhi</span>
                  </div>
                  <h3 className="font-serif font-black text-lg text-white mt-0.5 leading-tight">
                    ITPI HQ, New Delhi
                  </h3>
                  <p className="text-[11px] text-slate-300 font-medium">
                    Iconic Architectural Landmark of Urban Planners
                  </p>
                </div>
              </div>

              {/* Floating Stat Pills on Bottom */}
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-blue-50/90 border border-blue-200/80 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#0F3D8C] text-white flex items-center justify-center font-black text-xs shrink-0">
                    75+
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 block truncate">Years Heritage</span>
                    <span className="text-[10px] text-slate-500">1947–2027</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-red-50/90 border border-red-200/80 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#DC2626] text-white flex items-center justify-center font-black text-xs shrink-0">
                    2nd
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 block truncate">National Meet</span>
                    <span className="text-[10px] text-slate-500">Lucknow 2027</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Authentic Origin Story & Mission Bridge */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed text-justify">
              <p className="text-justify leading-relaxed first-letter:text-4xl first-letter:font-black first-letter:text-[#0F3D8C] first-letter:mr-2 first-letter:float-left first-letter:leading-none">
                The <strong>Institute of Town Planners India (ITPI)</strong> owes its origin to a small group of Town Planners of Delhi, who in <strong>1947</strong> decided to set up a professional Town Planning Institute on the lines similar to the <em>Royal Town Planning Institute, London</em>. The number of planners, which then did not exceed six, was too small for a registered society to be set up and therefore, the small group formed itself into an <strong>Indian Board of Town Planners</strong> and started working towards establishing a professional institute.
              </p>

              <p className="text-justify leading-relaxed">
                After three years of continuous work, the members of the Indian Board of Town Planners, who then numbered about fifteen, evaluated the possibility of forming the Institute of Town Planners, India and later on finalized the Memorandum, Articles of Association and Bye-laws of the Institute. In <strong>1951</strong>, ITPI was formally registered as the national apex professional body.
              </p>

              {/* Callout Box Connecting Profession & Sports Meet */}
              <div className="bg-gradient-to-r from-red-50/70 via-slate-50 to-blue-50/70 p-4 sm:p-5 rounded-lg border-l-4 border-l-[#DC2626] border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium text-justify leading-relaxed shadow-2xs">
                <strong className="text-[#DC2626] block font-bold text-sm mb-1 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#DC2626]" />
                  Bridging Profession &amp; Sportsmanship:
                </strong>
                Today, with 26+ State Chapters, ITPI fosters national spatial policies and regional development. Hosting the <strong>Second ITPI National Sports Meet 2027</strong> in Lucknow by the <em>UP Regional Chapter</em> brings city planners together from across India to celebrate camaraderie, physical fitness, and cultural unity under the banner of <span className="italic font-bold text-[#0F3D8C]">"Same Spirit, Different Fields"</span>.
              </div>
            </div>

            {/* 3 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="p-3.5 rounded-lg bg-white border border-slate-200 shadow-2xs hover:border-blue-300 transition-all">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-xs text-slate-900 leading-snug">{h.title}</h4>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{h.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* ========================================================
            3. EVENT METRICS STRIP (4 High-Impact Counters)
        ======================================================== */}
        <div className="relative mb-6 sm:mb-7">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-left sm:text-center shadow-xs hover:border-blue-300 transition-all">
              <span className="block text-2xl sm:text-3xl font-black text-[#0F3D8C]">16+</span>
              <span className="text-xs font-bold text-slate-800">State Chapters</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Across India</span>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-left sm:text-center shadow-xs hover:border-red-300 transition-all">
              <span className="block text-2xl sm:text-3xl font-black text-[#DC2626]">9</span>
              <span className="text-xs font-bold text-slate-800">Sports &amp; Games</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Formal &amp; Informal</span>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-left sm:text-center shadow-xs hover:border-blue-300 transition-all">
              <span className="block text-2xl sm:text-3xl font-black text-[#0F3D8C]">3 Days</span>
              <span className="text-xs font-bold text-slate-800">Sports &amp; Culture</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">8th – 10th Jan 2027</span>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-left sm:text-center shadow-xs hover:border-red-300 transition-all">
              <span className="block text-2xl sm:text-3xl font-black text-[#DC2626]">Pan-India</span>
              <span className="text-xs font-bold text-slate-800">Town Planners</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">Fellowship &amp; Unity</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            4. FOUR CORE OBJECTIVES (4 Clean Cards)
        ======================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6 sm:mb-7">
          {objectives.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
            5. UNIFIED ACTION STRIP & INVITATION CALLOUT
        ======================================================== */}
        <div className="p-5 sm:p-6 rounded-lg bg-gradient-to-r from-red-50/70 via-white to-blue-50/70 border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-black text-[#DC2626] uppercase tracking-wider block">
              "Muskuraiye, Aap Lucknow Mein Hain!"
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Official Invitation to all 16 Regional Chapters across India &bull; 8th to 10th January 2027 &bull; Hosted by ITPI UP Regional Chapter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#B70D2B] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm hover:from-red-600 hover:to-red-700 transition-all flex items-center gap-1.5"
            >
              <span>Nominate Contingent</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/about/origin"
              className="px-4 py-2.5 rounded-xl bg-white text-[#0F3D8C] border border-[#0F3D8C]/30 text-xs font-bold uppercase tracking-wider hover:bg-blue-50 transition-all"
            >
              Origin of ITPI
            </Link>

            <Link
              to="/guidelines"
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider hover:bg-slate-200 transition-all"
            >
              Event Guidelines
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
