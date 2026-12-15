import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, MapPin, Award, Users, Globe, ExternalLink,
  ArrowRight, ShieldCheck, Compass, CheckCircle2,
  Calendar, FileText, ChevronRight, Landmark, BookOpen
} from 'lucide-react';
import itpiHqImg from '../assets/images/itpi_hq_building_hd.webp';
import originHeroBanner from '../assets/images/origin_hero_banner.webp';
import { ITPI_OFFICE_MAP_URL } from '../constants/contactLinks';

export default function OriginPage() {
  const milestones = [
    {
      year: '1947',
      title: 'The Inception & First Gathering',
      desc: 'A small group of six visionary town planners gathered in Delhi with the resolute vision to establish a national professional town planning institute on the lines of the Royal Town Planning Institute, London.',
      badge: 'Foundational Era',
      highlight: true
    },
    {
      year: '1947–1950',
      title: 'Indian Board of Town Planners',
      desc: 'As six members were insufficient to register a statutory society, the pioneers formed the Indian Board of Town Planners. Over three years of dedication, membership expanded to fifteen committed planners.',
      badge: 'Constitution & By-Laws'
    },
    {
      year: '1951',
      title: 'Formal Registration & National Apex Body',
      desc: 'With fifteen members, the Memorandum, Articles of Association, and Bye-laws were finalized. ITPI was formally registered under the Societies Registration Act XXI of 1860 as India’s apex planning institution.',
      badge: 'Statutory Body',
      highlight: true
    },
    {
      year: 'Present & 2027',
      title: 'Pan-India Reach & 2nd National Sports Meet',
      desc: 'Today, ITPI encompasses 26+ State and Regional Chapters and over 5,000+ certified urban, regional, and transport planners. ITPI UP Regional Chapter proudly hosts the 2nd National Sports Meet 2027 in Lucknow.',
      badge: 'Diamond Jubilee Era'
    }
  ];

  const objectives = [
    {
      icon: Compass,
      title: 'Advancing Spatial Science',
      desc: 'Advancing the study and professional practice of town, country, and regional planning across urban and rural India.'
    },
    {
      icon: Building2,
      title: 'Sustainable Urban Habitat',
      desc: 'Promoting planned, resilient, and aesthetically harmonious development of Indian cities, towns, and metropolitan regions.'
    },
    {
      icon: ShieldCheck,
      title: 'Professional Code & Ethics',
      desc: 'Formulating and upholding stringent professional standards, ethics, and qualifications for certified urban planners.'
    },
    {
      icon: BookOpen,
      title: 'Advisory & Policy Governance',
      desc: 'Serving as the premier advisory body to Central and State Governments on master planning, statutory guidelines, and spatial policy.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          PAGE HERO / BREADCRUMB HEADER
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        {/* Cinematic Background Image Container */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={originHeroBanner}
            alt="Origin of ITPI Architectural Planning Studio Background"
            className="w-full h-full object-cover object-center filter brightness-110 contrast-105"
          />
          {/* Lighter Gradient: Preserves text clarity while showing architectural plans & models brightly */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/85 via-[#081A3A]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/50 via-transparent to-black/15" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-blue-200">About</span>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">Origin of ITPI</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-blue-900/70 border border-blue-400/40 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3 backdrop-blur-xs">
              <Landmark className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
              <span>Institutional History &amp; Legacy</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Origin of Institute of Town Planners, India
            </h1>
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              From a visionary assembly of six town planners in 1947 to India’s apex national statutory institution guiding the spatial transformation of a billion people.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN ORIGIN STORY & HISTORIC BUILDING SECTION
      ======================================================== */}
      <section className="relative py-8 sm:py-10 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
            
            {/* Left Column: HQ Image Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[440px] rounded-xl bg-gradient-to-b from-slate-100 to-white p-3.5 sm:p-4 shadow-xl border border-slate-200 group">
                
                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-slate-900 shadow-inner">
                  <img
                    src={itpiHqImg}
                    alt="ITPI National Headquarters, New Delhi"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                    <Building2 className="w-3 h-3 text-amber-400" />
                    <span>National Headquarters</span>
                  </div>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                    <div className="flex items-center gap-1.5 text-amber-400 text-[11px] font-bold">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>I.P. Estate, Ring Road, New Delhi</span>
                    </div>
                    <h3 className="font-sans font-black text-lg text-white mt-0.5 leading-tight">
                      ITPI HQ Building, New Delhi
                    </h3>
                    <p className="text-[11px] text-slate-300 font-medium">
                      Iconic Architectural Landmark of Urban Planners
                    </p>
                  </div>
                </div>

                {/* HQ Information Footer */}
                <div className="mt-3.5 p-3 rounded-xl bg-blue-50/80 border border-blue-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#0F3D8C] text-white flex items-center justify-center font-black text-xs">
                      75+
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-900 block leading-tight">Years of Heritage</span>
                      <span className="text-[10px] text-slate-500">1947–2027 Diamond Jubilee Era</span>
                    </div>
                  </div>

                  <a
                    href="https://itpi.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F3D8C] hover:text-[#DC2626] transition-colors"
                  >
                    <span>itpi.in</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </div>

            {/* Right Column: Authentic Origin Narrative */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-[#DC2626] text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Historical Genesis</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                The Inception of India’s Apex Town Planning Institution
              </h2>

              {/* Exact narrative from official itpi.in portal */}
              <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed text-justify">
                <p className="first-letter:text-5xl first-letter:font-black first-letter:text-[#0F3D8C] first-letter:mr-2.5 first-letter:float-left first-letter:leading-none">
                  The <strong>Institute of Town Planners India (ITPI)</strong> owes its origin to a small group of dedicated town planners, who, in <strong>1947</strong>, decided to set up a professional Town Planning Institute on the lines of the <em>Royal Town Planning Institute, London</em>. As the planners, numbered only six then, a registered society could not be set up.
                </p>

                <p>
                  Therefore, this small group formed itself into an <strong>Indian Board of Town Planners</strong> which after three years of continuous work formed the <strong>Institute of Town Planners India</strong> with members numbering only fifteen having its own Memorandum, Articles of Association and Bye-laws.
                </p>

                <p>
                  In <strong>1951</strong>, the Institute was formally registered under the <em>Societies Registration Act XXI of 1860</em> as the apex national body representing the town planning profession in India. Since its inception, ITPI has guided statutory planning frameworks, supported urban planning education, and advised both Central and State Governments on master planning, regional integration, and sustainable urbanization.
                </p>
              </div>

              {/* Highlight Callout Box: Sports Meet & Fellowship Connection */}
              <div className="p-4 sm:p-5 rounded-lg bg-gradient-to-r from-blue-50/80 via-slate-50 to-red-50/60 border-l-4 border-l-[#0F3D8C] border border-slate-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0F3D8C] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <Award className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#0F3D8C] uppercase tracking-wide">
                      Connecting Heritage &amp; Athletic Camaraderie
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 mt-1 leading-relaxed text-justify">
                      Carrying forward ITPI’s 75+ year tradition of professional solidarity, the <strong>2nd ITPI National Sports Meet 2027</strong> in Lucknow—hosted by the <strong>Uttar Pradesh Regional Chapter</strong>—brings together 16+ state chapters under the theme <em>"Same Spirit, Different Fields"</em> to celebrate health, endurance, and pan-India fellowship.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          HISTORICAL MILESTONES TIMELINE
      ======================================================== */}
      <section className="py-7 sm:py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-[11px] font-extrabold text-[#DC2626] uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              Chronology of Growth
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2.5">
              Key Historical Milestones
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((item, idx) => (
              <div
                key={idx}
                className={`relative rounded-lg p-5 border transition-all duration-300 hover:shadow-lg ${
                  item.highlight
                    ? 'bg-white border-[#0F3D8C]/40 shadow-sm ring-1 ring-[#0F3D8C]/20'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-black text-[#0F3D8C] font-sans">
                    {item.year}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    item.highlight ? 'bg-red-50 text-[#DC2626] border border-red-200' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed text-justify">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          INSTITUTIONAL OBJECTIVES & CORE PILLARS
      ======================================================== */}
      <section className="py-7 sm:py-10 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-[11px] font-extrabold text-[#0F3D8C] uppercase tracking-widest bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Charter Objectives
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2.5">
              Core Mission &amp; Purpose of ITPI
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Established by charter to foster professional excellence, sound spatial planning, and high ethical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {objectives.map((obj, i) => {
              const Icon = obj.icon;
              return (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-lg bg-slate-50 border border-slate-200/90 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#0F3D8C] flex items-center justify-center shrink-0 group-hover:bg-[#0F3D8C] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {obj.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify">
                    {obj.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================
          QUICK NAVIGATION TO LEADERSHIP & MEET
      ======================================================== */}
      <section className="py-10 bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Explore Leadership Addresses &amp; Sports Meet 2027
            </h3>
            <p className="text-xs sm:text-sm text-blue-200 mt-1">
              Read personal welcome messages from the Chapter Chairman and Organizing Secretary.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/about/chairmans-message"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#081A3A] text-xs font-bold hover:bg-amber-300 transition-colors shadow-sm"
            >
              <span>Chairman's Message</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/about/secretarys-message"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] text-white text-xs font-bold hover:bg-red-700 transition-colors shadow-sm"
            >
              <span>Secretary's Message</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
