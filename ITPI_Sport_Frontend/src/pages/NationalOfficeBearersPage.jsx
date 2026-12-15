import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award, Users, ChevronRight, ShieldCheck, BookOpen,
  Building2, Landmark, Trophy, Camera, MapPin, Compass, FileText
} from 'lucide-react';
import leaderNkPatel from '../assets/images/leader_nk_patel.webp';
import leaderPradeepKapoor from '../assets/images/leader_pradeep_kapoor.webp';
import leaderDevenderReddy from '../assets/images/leader_devender_reddy.webp';
import leaderVpKulshrestha from '../assets/images/leader_vp_kulshrestha.webp';
import officeBearersHero from '../assets/images/origin_hero_banner.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function NationalOfficeBearersPage() {
  // Verbatim 27 Council Members from Official Brochure (v16, Page 24) (3 Columns)
  const column1Members = [
    'Dr. R. K. Udayan',
    'Prof. Dr. Ashwani Luthra',
    'TPr. S. B. Honnur',
    'TPr. Rajesh PN.',
    'TPr. Jitendra L. Bhople',
    'Prof. Dr. Sejal Patel',
    'Prof. Dr. Indrani Dhar',
    'TPr. Kiran Raut',
    'TPr. Vertika Dagor'
  ];

  const column2Members = [
    'TPr. Anoop Kumar Srivastava',
    'TPr. N. Ravi Kumar',
    'Dr. Shubhasish Banerjee',
    'Prof. Dr. Ramesh Srikonda',
    'Prof. Dr. P.S.N Rao',
    'TPr. Prem Prakash Singh',
    'TPr. Akash Dhirendra Jha',
    'Prof. Dr. Ajay Kumar',
    'TPr. Nepram Gitkumar Singh'
  ];

  const column3Members = [
    'TPr. Satish Kumar Shrimali',
    'TPr. Pankaj Bawa',
    'TPr. Jitendra Sarma Kakoty',
    'Prof. U. C. Gadkari',
    'Prof. Dr. N. Sridharan',
    'TPr. Jagdeep Kumar Kapoor',
    'TPr. Gajanand Ram',
    'TPr. Shyanil Patel',
    'TPr. Alka Arya'
  ];

  const memberCount =
    column1Members.length + column2Members.length + column3Members.length;

  const atAGlance = [
    {
      value: '4',
      label: 'National Office Bearers',
      detail: 'Patron and executive leadership',
      icon: Landmark,
      tone: 'red',
    },
    {
      value: memberCount,
      label: 'National Council Members',
      detail: 'Members listed on this page',
      icon: Users,
      tone: 'blue',
    },
    {
      value: '26+',
      label: 'State & Regional Chapters',
      detail: 'Pan-India professional network',
      icon: MapPin,
      tone: 'amber',
    },
    {
      value: '5,000+',
      label: 'Certified Planners',
      detail: 'Urban, regional and transport',
      icon: Award,
      tone: 'emerald',
    },
    {
      value: '1947 / 1951',
      label: 'ITPI Milestones',
      detail: 'Origin / formal registration',
      icon: Building2,
      tone: 'indigo',
    },
  ];

  const cardTones = {
    red: {
      card: 'border-red-200 from-white via-red-50/70 to-rose-100/80 hover:border-red-300',
      icon: 'bg-white text-[#DC2626] ring-red-200',
      value: 'text-[#B91C1C]',
      rail: 'from-[#DC2626] to-rose-300',
      glow: 'bg-red-200/60',
    },
    blue: {
      card: 'border-blue-200 from-white via-blue-50/70 to-sky-100/80 hover:border-blue-300',
      icon: 'bg-white text-[#0F3D8C] ring-blue-200',
      value: 'text-[#0F3D8C]',
      rail: 'from-[#0F3D8C] to-sky-300',
      glow: 'bg-blue-200/60',
    },
    amber: {
      card: 'border-amber-200 from-white via-amber-50/70 to-yellow-100/80 hover:border-amber-300',
      icon: 'bg-white text-amber-700 ring-amber-200',
      value: 'text-amber-700',
      rail: 'from-amber-500 to-yellow-300',
      glow: 'bg-amber-200/60',
    },
    emerald: {
      card: 'border-emerald-200 from-white via-emerald-50/70 to-teal-100/80 hover:border-emerald-300',
      icon: 'bg-white text-emerald-700 ring-emerald-200',
      value: 'text-emerald-800',
      rail: 'from-emerald-600 to-teal-300',
      glow: 'bg-emerald-200/60',
    },
    indigo: {
      card: 'border-indigo-200 from-white via-indigo-50/70 to-violet-100/80 hover:border-indigo-300',
      icon: 'bg-white text-indigo-700 ring-indigo-200',
      value: 'text-indigo-800',
      rail: 'from-indigo-600 to-violet-300',
      glow: 'bg-indigo-200/60',
    },
  };

  const nationalMandate = [
    {
      title: 'Advancing Spatial Science',
      description:
        'Advancing town, country, and regional planning across urban and rural India.',
      icon: Compass,
    },
    {
      title: 'Sustainable Urban Habitat',
      description:
        'Promoting planned, resilient, and harmonious development of cities, towns, and metropolitan regions.',
      icon: Building2,
    },
    {
      title: 'Professional Standards & Ethics',
      description:
        'Supporting professional standards, ethics, and qualifications for town planners.',
      icon: ShieldCheck,
    },
    {
      title: 'Policy & Government Advisory',
      description:
        'Advising Central and State Governments on master planning, statutory guidelines, and spatial policy.',
      icon: Landmark,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={officeBearersHero}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/90 via-[#081A3A]/75 to-[#081A3A]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/50 via-transparent to-[#081A3A]/15" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-blue-200">Team ITPI</span>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">National Office Bearer</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <Landmark className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Apex National Leadership</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              ITPI National Office Bearers
            </h1>
            
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The national governance council of the Institute of Town Planners, India guiding statutory urban policies, academic rigor, and nationwide professional fraternity.
            </p>
          </div>

        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-7 sm:py-10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 text-center sm:mb-6">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
              ITPI at a glance
            </span>
            <h2 className="mt-1 text-lg font-black text-slate-900 sm:text-2xl">
              National reach, professional purpose
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {atAGlance.map((item) => {
              const Icon = item.icon;
              const tone = cardTones[item.tone];

              return (
                <div
                  key={item.label}
                  className={`group relative isolate overflow-hidden rounded-lg border bg-gradient-to-br p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${tone.card}`}
                >
                  <div className={`pointer-events-none absolute -right-7 -top-8 h-24 w-24 rounded-full blur-2xl ${tone.glow}`} />
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.rail}`} />
                  <div
                    className={`relative mb-3 flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ring-1 ${tone.icon}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className={`relative text-lg font-black leading-tight sm:text-xl ${tone.value}`}>
                    {item.value}
                  </div>
                  <div className="relative mt-1 text-[11px] font-extrabold leading-snug text-slate-800 sm:text-xs">
                    {item.label}
                  </div>
                  <p className="relative mt-1.5 text-[10px] leading-relaxed text-slate-600 sm:text-[11px]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN OFFICE BEARERS SHOWCASE (8-COL CARD + 4-COL STICKY SIDEBAR)
      ======================================================== */}
      <div className="py-6 sm:py-9">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

            {/* LEFT 8 COLUMNS: Official Document Wrapper Card */}
            <div className="lg:col-span-8">
              <div className="bg-[#FCFBF7] rounded-xl p-5 sm:p-8 lg:p-10 border-2 border-slate-300/80 shadow-xl space-y-8">
                
                {/* Top Official Banner Header */}
                <div className="text-center">
                  <div className="inline-block bg-[#0F3D8C] text-white px-8 py-3 rounded-lg font-black uppercase tracking-wider text-base sm:text-lg shadow-md border-b-4 border-amber-400">
                    ITPI National Office Bearer
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                    Institute of Town Planners, India • National Council Governance
                  </p>
                </div>

                {/* 1. PRESIDENT (Centered at Top matching Brochure Page 24) */}
                <div className="flex flex-col items-center">
                  <div className="relative group text-center flex flex-col items-center">
                    <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] via-amber-400 to-[#0F3D8C] shadow-xl group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={leaderPradeepKapoor}
                        alt="TPr. Pradeep Kapoor - President"
                        className="w-full h-full object-cover object-top rounded-full bg-slate-100"
                      />
                    </div>
                    
                    <div className="mt-3.5 inline-block bg-[#081A3A] text-white text-xs font-black px-5 py-1 rounded-md tracking-wide shadow-sm">
                      President
                    </div>
                    
                    <h3 className="font-sans font-black text-xl sm:text-2xl text-[#A00B18] mt-1.5 tracking-tight">
                      TPr. Pradeep Kapoor
                    </h3>
                  </div>
                </div>

                {/* 2. THREE EXECUTIVE LEADERS (Vice President, PATRON, Secretary General) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200/80">
                  
                  {/* Vice President */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={leaderDevenderReddy}
                        alt="TPr. S. Devender Reddy - Vice President"
                        className="w-full h-full object-cover object-top rounded-full bg-slate-100"
                        style={{ filter: 'brightness(1.1) contrast(1.08) saturate(1.04)' }}
                      />
                    </div>
                    <div className="mt-3 inline-block bg-[#081A3A] text-white text-[11px] font-black px-4 py-1 rounded-md tracking-wider shadow-xs">
                      Vice President
                    </div>
                    <h4 className="font-sans font-black text-base sm:text-lg text-[#A00B18] mt-1.5">
                      TPr. S. Devender Reddy
                    </h4>
                  </div>

                  {/* PATRON */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] via-amber-400 to-[#0F3D8C] shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={leaderNkPatel}
                        alt="TPr. N K Patel - Patron"
                        className="w-full h-full object-cover object-top rounded-full bg-slate-100"
                      />
                    </div>
                    <div className="mt-3 inline-block bg-[#081A3A] text-white text-[11px] font-black px-5 py-1 rounded-md uppercase tracking-widest shadow-xs">
                      PATRON
                    </div>
                    <h4 className="font-sans font-black text-base sm:text-lg text-[#A00B18] mt-1.5">
                      TPr. N K Patel
                    </h4>
                  </div>

                  {/* Secretary General */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#DC2626] to-[#0F3D8C] shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={leaderVpKulshrestha}
                        alt="TPr. V. P. Kulshrestha - Secretary General"
                        className="w-full h-full object-cover object-top rounded-full bg-slate-100"
                        style={{ filter: 'brightness(1.1) contrast(1.08) saturate(1.04)' }}
                      />
                    </div>
                    <div className="mt-3 inline-block bg-[#081A3A] text-white text-[11px] font-black px-4 py-1 rounded-md tracking-wider shadow-xs">
                      Secretary General
                    </div>
                    <h4 className="font-sans font-black text-base sm:text-lg text-[#A00B18] mt-1.5">
                      TPr. V. P. Kulshrestha
                    </h4>
                  </div>

                </div>

                {/* 3. NATIONAL COUNCIL MEMBERS (3-Column Grid Directly Under Leadership) */}
                <div className="pt-6 border-t-2 border-slate-200 space-y-6">
                  
                  {/* Blue Ribbon Header for Members */}
                  <div className="flex justify-center">
                    <div className="inline-block bg-[#0F3D8C] text-white px-8 py-2 rounded-xl font-black uppercase tracking-widest text-sm shadow-md">
                      MEMBERS
                    </div>
                  </div>

                  {/* 3 Columns of Members */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
                    
                    {/* Column 1 */}
                    <div className="space-y-2.5 bg-white/90 p-4 rounded-lg border border-slate-200/80">
                      {column1Members.map((name, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-100 last:border-0 hover:text-[#0F3D8C] transition-colors">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                          <span>{name}</span>
                        </div>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-2.5 bg-white/90 p-4 rounded-lg border border-slate-200/80">
                      {column2Members.map((name, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-100 last:border-0 hover:text-[#0F3D8C] transition-colors">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                          <span>{name}</span>
                        </div>
                      ))}
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-2.5 bg-white/90 p-4 rounded-lg border border-slate-200/80">
                      {column3Members.map((name, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-slate-800 py-1.5 border-b border-slate-100 last:border-0 hover:text-[#0F3D8C] transition-colors">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                          <span>{name}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

              </div>
            </div>

            {/* RIGHT 4 COLUMNS: Shifted Institutional Mandate + Companion Committees + Quick Links */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">

              {/* 1. Institutional Mandate ("The work behind national leadership") */}
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3.5">
                <div className="pb-2.5 border-b border-slate-100">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#DC2626]">
                    Institutional Mandate
                  </span>
                  <h2 className="mt-1 text-base sm:text-lg font-black text-slate-900 leading-snug">
                    The work behind national leadership
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    ITPI advances the town planning profession through research,
                    sustainable development, professional standards, and policy
                    guidance.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {nationalMandate.map((item) => {
                    const Icon = item.icon;
                    return (
                      <article
                        key={item.title}
                        className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 transition-colors hover:border-blue-200 hover:bg-white"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#0F3D8C] shadow-xs">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-xs sm:text-[13px] font-extrabold leading-snug text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* 2. Companion Team ITPI Cards */}
              <div className="space-y-3">
                <Link
                  to="/team-itpi/national-sports-committee"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#DC2626] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      National Sports Board
                    </div>
                    <div className="text-sm font-black text-slate-900 group-hover:text-[#DC2626] transition-colors mt-0.5">
                      ITPI National Sports Committee &rarr;
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4" />
                  </div>
                </Link>

                <Link
                  to="/team-itpi/organising-committee-members"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Host Organising Team
                    </div>
                    <div className="text-sm font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors mt-0.5">
                      Organising Committee UP Chapter &rarr;
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F3D8C] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                </Link>

                <Link
                  to="/team-itpi/organising-committee-uprc"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Host State Chapter
                    </div>
                    <div className="text-sm font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors mt-0.5">
                      UPRC Host Operations &amp; Committees &rarr;
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#081A3A] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                </Link>
              </div>

              {/* 3. Quick Explore Links */}
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#081A3A] pb-2 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                  <span>Explore Meet Resources</span>
                </h3>

                <div className="space-y-1.5">
                  {[
                    { label: 'Origin of ITPI', to: '/about/origin', icon: Building2 },
                    { label: "Chairman's Message", to: '/about/chairmans-message', icon: FileText },
                    { label: "Secretary's Message", to: '/about/secretarys-message', icon: FileText },
                    { label: 'Championship Guidelines', to: '/guidelines', icon: ShieldCheck },
                    { label: 'Publications & Resources', to: '/publications', icon: BookOpen },
                    { label: 'Photo Gallery', to: '/gallery', icon: Camera },
                  ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center justify-between px-3 py-2 rounded-md bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#0F3D8C] text-xs font-bold transition-colors group"
                      >
                        <span className="flex items-center gap-2">
                          <ItemIcon className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0F3D8C] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

            </aside>

          </div>
        </div>
      </div>

      {/* Global Heritage Call To Action */}
      <HeritageCtaSection />

    </div>
  );
}
