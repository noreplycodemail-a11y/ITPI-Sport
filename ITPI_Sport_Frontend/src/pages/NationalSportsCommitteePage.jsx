import React from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy, Users, ChevronRight, ShieldCheck,
  Building2, Landmark, BookOpen, Camera, FileText, MapPin
} from 'lucide-react';
import leaderAnoopKumar from '../assets/images/leader_anoop_kumar.webp';
import leaderPushpendraKumar from '../assets/images/leader_pushpendra_kumar.webp';
import leaderRahulKumar from '../assets/images/leader_rahul_kumar.webp';
import leaderRajKumarUdayan from '../assets/ITPI Org commitee/Raj Kumar Udayan (Co-convener.webp';
import sportsCommitteeHero from '../assets/images/cricket_stadium_action.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function NationalSportsCommitteePage() {
  // 22 Verbatim State & HQ Members from Official Brochure (v16, Page 25)
  const stateMembers = [
    { name: 'TPr. Reena Kanojiya', role: 'Member', chapter: 'ITPI Headquarters', code: 'HQ' },
    { name: 'Dr. D. Srinivas', role: 'Member', chapter: 'Andhra Pradesh Regional Chapter', code: 'AP' },
    { name: 'TPr. Pradeep Kumar Kori', role: 'Member', chapter: 'Bihar Regional Chapter', code: 'BR' },
    { name: 'Sh. Saumye Khanna', role: 'Member', chapter: 'Delhi Regional Chapter', code: 'DL' },
    { name: 'TPr. Sanjay A. Halornekar', role: 'Member', chapter: 'Goa Regional Chapter', code: 'GA' },
    { name: 'TPr. Rasik Sharma', role: 'Member', chapter: 'Himachal Pradesh Regional Chapter', code: 'HP' },
    { name: 'TPr. Shyanil Patel', role: 'Member', chapter: 'Gujarat Regional Chapter', code: 'GJ' },
    { name: 'TPr. Yajan Chaudhary', role: 'Member', chapter: 'Haryana Regional Chapter', code: 'HR' },
    { name: 'TPr. Raashid Aslam Moghal', role: 'Member', chapter: 'Jammu and Kashmir Regional Chapter', code: 'JK' },
    { name: 'TPr. Avishek Kumar Singh', role: 'Member', chapter: 'Jharkhand Regional Chapter', code: 'JH' },
    { name: 'TPr. Prakash R', role: 'Member', chapter: 'Karnataka Regional Chapter', code: 'KA' },
    { name: 'Sri. Vineesh Vidyadharan', role: 'Member', chapter: 'Kerala Regional Chapter', code: 'KL' },
    { name: 'TPr. Jai Singh', role: 'Member', chapter: 'Madhya Pradesh Regional Chapter', code: 'MP' },
    { name: 'TPr. Deepti Gawde', role: 'Member', chapter: 'Maharashtra (Mumbai) Regional Chapter', code: 'MH' },
    { name: 'TPr. Amit S. Shirpurkar', role: 'Member', chapter: 'Maharashtra (Nagpur) Regional Chapter', code: 'MH' },
    { name: 'TPr. Subhadeep Bhattacharjee', role: 'Member', chapter: 'North East Regional Chapter', code: 'NE' },
    { name: 'TPr. Shreyash Subudhi', role: 'Member', chapter: 'Odisha Regional Chapter', code: 'OD' },
    { name: 'TPr. Subash Chandra Sharma', role: 'Member', chapter: 'Rajasthan Regional Chapter', code: 'RJ' },
    { name: 'TPr. Sudarsana Murthy', role: 'Member', chapter: 'Tamil Nadu Regional Chapter', code: 'TN' },
    { name: 'TPr. B. Jeevan Babu', role: 'Member', chapter: 'Telangana Regional Chapter', code: 'TS' },
    { name: 'TPr. Preeti Saini', role: 'Member', chapter: 'Uttarakhand Regional Chapter', code: 'UK' },
    { name: 'TPr. Sayan Acharjee', role: 'Member', chapter: 'West Bengal Regional Chapter', code: 'WB' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={sportsCommitteeHero}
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
            <span className="text-white font-bold">National Sports Committee</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>National Sports Governing Board</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              ITPI National Sports Committee
            </h1>
            
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The apex committee orchestrating the Second National Sports Meet 2027, uniting 16 regional chapters through athletic excellence, sportsmanship, and inter-chapter camaraderie.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          BROCHURE DOCUMENT CARD + RIGHT SIDEBAR (2-COLUMN LAYOUT)
      ======================================================== */}
      <div className="py-6 sm:py-9">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

            {/* LEFT 8 COLUMNS: Official National Sports Committee Document Card */}
            <div className="lg:col-span-8">
              <div className="bg-[#FCFBF7] rounded-xl p-5 sm:p-8 lg:p-10 border-2 border-slate-300/80 shadow-xl relative overflow-hidden space-y-8">
                
                {/* Top Red Pill Header (Verbatim from Brochure) */}
                <div className="text-center">
                  <div className="inline-block bg-[#A00B18] text-white px-6 sm:px-10 py-2.5 sm:py-3 rounded-lg font-black uppercase tracking-wider text-sm sm:text-xl shadow-md border border-red-700">
                    ITPI National Sports Committee
                  </div>
                </div>

                {/* Top 4 Executives Grid (2x2 with Divider) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 relative pt-2">
                  
                  {/* Vertical Center Divider on Desktop */}
                  <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-slate-300"></div>

                  {/* Top Left: CHAIRMAN */}
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                      <img
                        src={leaderAnoopKumar}
                        alt="TPr. Anoop Kumar Srivastava"
                        className="w-full h-full object-cover object-top rounded-full"
                      />
                    </div>
                    <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                      CHAIRMAN
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                        TPr. Anoop Kumar Srivastava
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                        UP Regional Chapter
                      </p>
                    </div>
                  </div>

                  {/* Top Right: CO-CHAIRMAN */}
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                      <img
                        src={leaderRajKumarUdayan}
                        alt="Dr. Raj Kumar Udayan"
                        className="w-full h-full object-cover object-top rounded-full bg-white"
                      />
                    </div>
                    <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                      CO-CHAIRMAN
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                        Dr. Raj Kumar Udayan
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                        UP Regional Chapter
                      </p>
                    </div>
                  </div>

                  {/* Bottom Left: CO-CHAIRMAN */}
                  <div className="flex flex-col items-center text-center space-y-3 pt-4 md:pt-6 border-t md:border-t-0 border-slate-200">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                      <img
                        src={leaderRahulKumar}
                        alt="TPr. Rahul Kumar"
                        className="w-full h-full object-cover object-top rounded-full bg-white"
                      />
                    </div>
                    <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                      CO-CHAIRMAN
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                        TPr. Rahul Kumar
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                        Punjab Regional Chapter
                      </p>
                    </div>
                  </div>

                  {/* Bottom Right: SECRETARY */}
                  <div className="flex flex-col items-center text-center space-y-3 pt-4 md:pt-6 border-t md:border-t-0 border-slate-200">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#A00B18] via-amber-400 to-[#0F3D8C] shadow-lg mb-1">
                      <img
                        src={leaderPushpendraKumar}
                        alt="TPr. Pushpendra Kumar"
                        className="w-full h-full object-cover object-top rounded-full"
                      />
                    </div>
                    <div className="inline-block bg-[#08295E] text-white px-6 py-1 rounded-md text-xs font-black uppercase tracking-widest shadow-xs">
                      SECRETARY
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-[#A00B18] tracking-tight">
                        TPr. Pushpendra Kumar
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                        UP Regional Chapter
                      </p>
                    </div>
                  </div>

                </div>

                {/* Horizontal Line before State Members */}
                <div className="w-full h-[1.5px] bg-slate-300 my-4"></div>

                {/* 22 State & HQ Members List (2 Explicit Columns matching Brochure Page 25) */}
                <div className="space-y-4 px-1 sm:px-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {[stateMembers.slice(0, 11), stateMembers.slice(11)].map((columnMembers, colIdx) => (
                      <div key={colIdx} className="space-y-3.5">
                        {columnMembers.map((member, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 py-0.5 group">
                            <div className="w-4 h-4 mt-1 shrink-0 flex items-center justify-center">
                              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                                <path
                                  d="M4 12L9 17L20 6"
                                  stroke="#A00B18"
                                  strokeWidth="3.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>

                            <div className="text-sm leading-snug">
                              <div>
                                <span className="font-bold text-slate-900 group-hover:text-[#A00B18] transition-colors">
                                  {member.name}
                                </span>{' '}
                                <span className="font-semibold text-slate-600">({member.role})</span>
                              </div>
                              <div className="text-xs sm:text-[13px] font-medium text-slate-700 mt-0.5">
                                {member.chapter}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Seal Badge */}
                <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold">Official Resolution — ITPI National Sports Committee 2026–2027</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0F3D8C]">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>Host: Lucknow, Uttar Pradesh</span>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT 4 COLUMNS: Committee Theory + Companion Team Cards + Quick Explore Links */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">

              {/* 1. Committee Governance & Theory Overview */}
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-slate-100">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F3D8C] flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 leading-tight">
                      Committee Mandate &amp; Role
                    </h3>
                    <span className="text-[11px] font-medium text-slate-500">
                      National Sports Governance
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  Constituted by the Institute of Town Planners, India, the National Sports Committee coordinates participating state regional chapters for the Second ITPI National Sports Meet 2027 in Lucknow.
                </p>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  The committee oversees eligibility norms, match scheduling across formal and informal disciplines, disciplinary oversight, and seamless inter-chapter camaraderie under the motto <em>"Same Spirit, Different Fields"</em>.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="block text-sm font-black text-[#0F3D8C]">16+ Chapters</span>
                    <span className="text-[10px] font-semibold text-slate-500">State Representatives</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="block text-sm font-black text-[#DC2626]">8–10 Jan 2027</span>
                    <span className="text-[10px] font-semibold text-slate-500">Lucknow Host Meet</span>
                  </div>
                </div>
              </div>

              {/* 2. Shifted Companion Team ITPI Cards (Photo 2 Content) */}
              <div className="space-y-3">
                <Link
                  to="/team-itpi/national-office-bearers"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Apex Governance
                    </div>
                    <div className="text-sm font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors mt-0.5">
                      ITPI National Office Bearers &rarr;
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F3D8C] flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" />
                  </div>
                </Link>

                <Link
                  to="/team-itpi/organising-committee-uprc"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-[#DC2626] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Host State Chapter
                    </div>
                    <div className="text-sm font-black text-slate-900 group-hover:text-[#DC2626] transition-colors mt-0.5">
                      Organising Committee UP Regional Chapter &rarr;
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" />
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
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#081A3A] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                </Link>
              </div>

              {/* 3. Quick Explore Links (From Photo 3 Navigation) */}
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

      {/* Heritage CTA Bar */}
      <HeritageCtaSection />

    </div>
  );
}
