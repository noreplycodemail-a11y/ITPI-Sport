import React from 'react';
import { Link } from 'react-router-dom';
import {
  Quote, Award, MapPin, Calendar, Mail, Phone,
  ArrowRight, ChevronRight, CheckCircle2, ShieldCheck,
  Building2, Users, Trophy, Activity, Footprints,
  HeartPulse, Compass, Smile
} from 'lucide-react';
import leaderPushpendra from '../assets/images/leader_pushpendra_kumar.webp';
import secretaryHeroBanner from '../assets/images/secretary_hero_banner.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function SecretarysMessagePage() {
  const messageCoreValues = [
    {
      icon: Users,
      title: 'Teamwork & Perseverance',
      desc: 'Every game teaches us to respond to challenges, trust our teammates, and make thoughtful strategic decisions.'
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Respect',
      desc: 'Competing wholeheartedly while strictly upholding fair play, respecting match officials, and honoring opponent achievements.'
    },
    {
      icon: HeartPulse,
      title: 'Fitness & Renewal',
      desc: 'Active sporting helps urban planners maintain wellness, relieve professional stress, and return with renewed creativity.'
    },
    {
      icon: Trophy,
      title: 'Fellowship Across Chapters',
      desc: 'Strengthening lifelong professional bonds and interstate camaraderie across all participating ITPI Regional Chapters.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          PAGE HERO / BREADCRUMB
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#0F3D8C] overflow-hidden">
        {/* Cinematic Background Image Container */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={secretaryHeroBanner}
            alt="Secretary Sports Pavilion Arena Background"
            className="w-full h-full object-cover object-center filter brightness-110 contrast-105"
          />
          {/* Lighter Gradient: Preserves text clarity while showing sports pavilion & arena floodlights */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/90 via-[#081A3A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/60 via-transparent to-black/20" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-blue-200">About</span>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">Secretary's Message</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#0F3D8C] border border-blue-400/40 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-2 sm:mb-3 shadow-md">
              <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300" />
              <span>Official Secretariat Address</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Message from the Secretary
            </h1>
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              Official address by <strong>Mr. Pushpendra</strong>, Secretary, Sports Committee, welcoming state contingents and sports enthusiasts to the Second ITPI National Sports Meet 2027 in Lucknow.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN MESSAGE CONTENT SECTION (Strictly from Official Scan)
      ======================================================== */}
      <section className="py-8 sm:py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Official Document Ribbon Header Badge */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-block bg-[#0F3D8C] text-white px-7 py-2.5 rounded-xl font-black uppercase tracking-wider text-sm sm:text-base shadow-md border-b-2 border-amber-400">
              MESSAGE FROM THE SECRETARY, SPORTS COMMITTEE
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
              Second ITPI National Sports Meet 2027 • Lucknow, 8–10 January 2027
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            
            {/* Left Column: Official Profile Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start flex flex-col items-center">
              <div className="relative w-full max-w-[420px] rounded-xl bg-white p-5 shadow-xl border border-slate-200 group">
                
                {/* Photo Container */}
                <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-slate-900 shadow-md border border-slate-100">
                  <img
                    src={leaderPushpendra}
                    alt="Mr. Pushpendra - Secretary Sports Committee"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 bg-[#0F3D8C] text-white px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-amber-300" />
                    <span>Secretariat Leadership</span>
                  </div>

                  {/* Bottom Gradient Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                    <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> Lucknow 2027
                    </span>
                    <h3 className="font-sans font-black text-xl text-white mt-0.5 leading-tight">
                      Mr. Pushpendra
                    </h3>
                    <p className="text-xs text-slate-300 font-semibold tracking-wide uppercase">
                      SECRETARY SPORTS COMMITTEE
                    </p>
                  </div>
                </div>

                {/* Brochure Style Badge Card */}
                <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-[#0F3D8C] to-[#1E3A8A] text-white shadow-md flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-sm tracking-wide text-white">
                      Mr. Pushpendra
                    </h4>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-amber-300">
                      SECRETARY SPORTS COMMITTEE
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-0.5 bg-white/10 rounded-full text-[10px] font-bold text-blue-200">
                      ITPI UPRC
                    </span>
                  </div>
                </div>

                {/* Profile Details List */}
                <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="text-slate-500">Designation:</span>
                    <span className="text-[#0F3D8C]">Secretary, Sports Committee</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-slate-200 pt-2">
                    <span className="text-slate-500">Chapter:</span>
                    <span>ITPI Uttar Pradesh Regional Chapter</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-slate-200 pt-2">
                    <span className="text-slate-500">Event Dates:</span>
                    <span className="text-[#0F3D8C]">8–10 January 2027</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-slate-200 pt-2">
                    <span className="text-slate-500">Host City:</span>
                    <span>Lucknow, Uttar Pradesh</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Complete Message Narrative Verbatim from Brochure */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Official Letter Container */}
              <div className="bg-white rounded-xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
                
                {/* Salutation */}
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                    Dear Fellow Planners and Sports Enthusiasts,
                  </h3>
                </div>

                {/* Body Paragraphs Verbatim */}
                <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed text-justify">
                  <p>
                    It gives me immense pleasure to welcome you to the <strong>Second ITPI National Sports Meet 2027</strong>, being hosted by the ITPI Uttar Pradesh Regional Chapter in Lucknow from <strong>8–10 January 2027</strong>.
                  </p>

                  <p>
                    This meet celebrates the sporting talent, enthusiasm and fellowship within our planning fraternity. It offers an opportunity to come together beyond our professional responsibilities, represent our chapters with pride and strengthen friendships through the joy of participation.
                  </p>

                  <p>
                    As planners, we understand the importance of teamwork, thoughtful decisions and perseverance. The sporting arena puts these same qualities into practice. Every game teaches us to respond to challenges, trust our teammates, respect different abilities and accept results with grace. Making sports a regular part of our lives also helps us maintain fitness, manage stress and return to our work with renewed energy.
                  </p>

                  <p>
                    Our endeavour is to make this edition a welcoming and memorable experience for every participant. I encourage all teams to compete wholeheartedly, uphold the rules and show respect towards fellow players, referees and volunteers. Let us applaud an opponent's achievement as warmly as we celebrate our own.
                  </p>

                  <p>
                    I sincerely appreciate the efforts of the organising committee, sports coordinators, volunteers and supporters whose commitment makes this gathering possible. My thanks also go to every participating chapter for bringing its enthusiasm and sporting spirit to Lucknow.
                  </p>

                  <p>
                    May you leave this meet with cherished memories, stronger friendships and fresh motivation to keep playing.
                  </p>
                </div>

                {/* Core Callout Quote / Motto from Official Scan */}
                <div className="relative p-6 sm:p-7 rounded-lg bg-gradient-to-r from-[#0F3D8C] via-[#1E3A8A] to-[#081A3A] text-white shadow-lg overflow-hidden border border-blue-400/30">
                  <Quote className="absolute right-4 bottom-2 w-20 h-20 text-white/10 pointer-events-none" />
                  <p className="text-base sm:text-lg font-black text-amber-300 italic leading-snug">
                    “Let us play with passion, compete with integrity and celebrate together.”
                  </p>
                  <div className="mt-2 text-xs font-semibold text-blue-200">
                    — Core Theme &amp; Vision • 2nd ITPI National Sports Meet 2027
                  </div>
                </div>

                {/* Formal Sign-off Block */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 font-semibold italic">Warm regards,</p>
                    <h4 className="font-black text-slate-900 text-base">
                      Mr. Pushpendra
                    </h4>
                    <p className="text-xs text-[#0F3D8C] font-extrabold uppercase tracking-wide">
                      Secretary, Sports Committee
                    </p>
                    <p className="text-xs text-slate-700 font-medium">
                      Second ITPI National Sports Meet 2027
                    </p>
                    <p className="text-xs text-slate-500">
                      ITPI Uttar Pradesh Regional Chapter
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to="/about/chairmans-message"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      <span>Chairman's Message</span>
                    </Link>
                    <Link
                      to="/guidelines"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-bold hover:bg-red-700 transition shadow-sm"
                    >
                      <span>Championship Guidelines</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          SECRETARIAT VALUES SECTION
      ======================================================== */}
      <section className="py-7 sm:py-10 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] font-extrabold text-[#0F3D8C] uppercase tracking-widest bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full">
              Core Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2.5">
              Guiding Ethos of the Sports Meet
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#0F3D8C] to-[#DC2626] mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {messageCoreValues.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-lg bg-slate-50 border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100/70 text-[#0F3D8C] flex items-center justify-center shrink-0 group-hover:bg-[#0F3D8C] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Shared Heritage CTA Section */}
      <HeritageCtaSection />

    </div>
  );
}
