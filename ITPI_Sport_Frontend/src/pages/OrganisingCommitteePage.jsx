import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, Users, ChevronRight, ShieldCheck, CheckCircle2,
  Trophy, MapPin, Phone, Mail, Award, Landmark,
  Calendar, Clock, HeartPulse, Utensils, Music, Megaphone,
  Briefcase, FileSpreadsheet, Download
} from 'lucide-react';
import leaderAnoopKumar from '../assets/images/leader_anoop_kumar.webp';
import leaderPushpendraKumar from '../assets/images/leader_pushpendra_kumar.webp';
import organisingCommitteeHero from '../assets/images/gallery_opening_ceremony.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function OrganisingCommitteePage() {
  const [activeTab, setActiveTab] = useState('all');

  // Core Host Leadership
  const hostLeadership = [
    {
      name: 'TPr. Anoop Kumar Srivastava',
      designation: 'Patron & Host Chairman',
      subTitle: 'Chairman, ITPI UP Regional Chapter',
      image: leaderAnoopKumar,
      quote: 'Lucknow welcomes urban planners from across the nation with warmth, timeless heritage, and premier sporting hospitality.'
    },
    {
      name: 'TPr. Pushpendra Kumar',
      designation: 'Organising Secretary & Meet Director',
      subTitle: 'Secretary, ITPI UP Regional Chapter & Secretary National Sports Committee',
      image: leaderPushpendraKumar,
      quote: 'Our commitment is to deliver an unforgettable tournament experience marked by fair play, world-class venues, and deep fraternal bonds.'
    }
  ];

  // Key Convenor & Co-Convenors (Brochure Page 26)
  const convenors = [
    {
      name: 'Dr. R. K. Udayan',
      role: 'Convenor',
      chapter: 'ITPI Uttar Pradesh Regional Chapter',
      tag: 'Convenor'
    },
    {
      name: 'Sanjeev Kashyap',
      role: 'Co-Convenor',
      chapter: 'ITPI Uttar Pradesh Regional Chapter',
      tag: 'Co-Convenor'
    },
    {
      name: 'Devesh Mani Tripathi',
      role: 'Co-Convenor',
      chapter: 'ITPI Uttar Pradesh Regional Chapter',
      tag: 'Co-Convenor'
    }
  ];

  // Functional Working Committees
  const workingCommittees = [
    {
      id: 'tech',
      title: 'Technical, Rules & Fixtures Committee',
      icon: Trophy,
      color: 'border-red-500 text-red-600 bg-red-50',
      description: 'Oversees match officiating, BCCI/TTFI/BWF certified umpires, computerized match scoring, tournament brackets, and disciplinary compliance.',
      members: ['TPr. Pushpendra Kumar (Convenor)', 'Dr. Raj Kumar Udayan', 'TPr. Rahul Kumar (Advisor)', 'State Technical Observers']
    },
    {
      id: 'venues',
      title: 'Venues, Pitches & Arena Infrastructure',
      icon: Landmark,
      color: 'border-blue-500 text-blue-600 bg-blue-50',
      description: 'Ensures match readiness of international turf cricket grounds, indoor synthetic badminton courts, Olympic table tennis arena, digital scoreboards and floodlights.',
      members: ['TPr. Akash Dhirendra Jha (In-charge)', 'TPr. Kiran Raut', 'Ground Logistics Supervisors', 'Arena Facility Managers']
    },
    {
      id: 'reception',
      title: 'Contingents Reception & Accommodation Desk',
      icon: Users,
      color: 'border-purple-500 text-purple-600 bg-purple-50',
      description: 'Manages 24x7 welcome desks at Lucknow Airport and Charbagh Railway Station, twin-sharing luxury hotel room allotments, registration kits, and transport shuttles.',
      members: ['TPr. Vertika Dagor (Coordinator)', 'Dr. Shubhasish Banerjee', 'Liaison Officers for 16 Chapters', 'Student Volunteers Desk']
    },
    {
      id: 'hospitality',
      title: 'Hospitality, Catering & Awadhi Banquets',
      icon: Utensils,
      color: 'border-amber-500 text-amber-600 bg-amber-50',
      description: 'Curates authentic culinary experiences including signature Awadhi banquets (Galawati Kebabs, Sheermal, Biryani), tailored sports nutrition, and tournament hydration zones.',
      members: ['TPr. Prem Prakash Singh (Head)', 'Executive Chefs & F&B Team', 'Hydration Managers at all Venues']
    },
    {
      id: 'medical',
      title: 'Medical, Physiotherapy & Emergency Response',
      icon: HeartPulse,
      color: 'border-emerald-500 text-emerald-600 bg-emerald-50',
      description: 'Provides on-field sports physiotherapists for immediate injury rehabilitation, emergency medical stations, and 24x7 ambulance standby tied up with top Lucknow super-specialty hospitals.',
      members: ['Dr. R. K. Udayan (Medical Lead)', 'Certified Sports Physio Squad', 'Paramedical & First Aid Team']
    },
    {
      id: 'cultural',
      title: 'Ceremonies, Gala Evening & Cultural Affairs',
      icon: Music,
      color: 'border-pink-500 text-pink-600 bg-pink-50',
      description: 'Orchestrates the Grand March Past of all 16 state contingents, Kathak cultural recitals, delegate networking evening, musical showcase, and the Championship Valedictory Ceremony.',
      members: ['Prof. Dr. Indrani Dhar (Cultural Lead)', 'UPRC Event Coordinators', 'Cultural Production Crew']
    },
    {
      id: 'media',
      title: 'Media, PR & Digital Communications Cell',
      icon: Megaphone,
      color: 'border-indigo-500 text-indigo-600 bg-indigo-50',
      description: 'Manages live web match updates, daily tournament bulletins, official photography, video documentaries, national sports press coverage, and social media feeds.',
      members: ['Digital Communications Wing', 'Tournament Media Liaison', 'Live Scoring Operators']
    },
    {
      id: 'finance',
      title: 'Finance, Registration & Governance Committee',
      icon: Briefcase,
      color: 'border-slate-500 text-slate-700 bg-slate-100',
      description: 'Supervises contingent registration verification, accounts auditing, sponsorship administration, official receipts, and national compliance adherence.',
      members: ['TPr. Jitendra L. Bhople (Treasurer)', 'Host Chapter Executive Council', 'Audit & Accounts Officers']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={organisingCommitteeHero}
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
            <span className="text-white font-bold truncate">Organising Committee UPRC</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Host Chapter Secretariat &bull; Lucknow 2027</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              ITPI Organising Committee <br className="hidden sm:inline" />
              <span className="text-amber-400">UP Regional Chapter</span>
            </h1>
            
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The host operational powerhouse delivering seamless ground logistics, technical governance, sports arenas, Awadhi hospitality, and cultural celebrations for the 2nd ITPI National Sports Meet.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          HOST LEADERSHIP SHOWCASE (2 KEY EXECUTIVES)
      ======================================================== */}
      <section className="py-7 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-block bg-[#081A3A] text-white px-5 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-2">
              Host Chapter Leadership
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#081A3A] tracking-tight">
              Spearheading the National Meet
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Guiding execution, inter-agency coordination, and welcoming all visiting delegations to the City of Nawabs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hostLeadership.map((leader, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 sm:p-8 border-2 border-slate-200 hover:border-[#DC2626] shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                    <div className="w-28 h-28 rounded-lg overflow-hidden shrink-0 shadow-lg border-2 border-amber-400 bg-slate-100">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <span className="inline-block px-3 py-1 bg-red-100 text-[#DC2626] text-xs font-black uppercase tracking-wider rounded-lg mb-2">
                        {leader.designation}
                      </span>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">
                        {leader.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-[#0F3D8C] mt-0.5">
                        {leader.subTitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-slate-700 italic bg-slate-50 p-4 rounded-xl border-l-4 border-[#0F3D8C]">
                    "{leader.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                    Lucknow, Uttar Pradesh
                  </span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                    Host Chapter Secretariat
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          KEY CONVENORS & ADVISORS
      ======================================================== */}
      <section className="py-10 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#DC2626]">
                Host Steering Team
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#081A3A] tracking-tight">
                Convenor &amp; Co-Convenors
              </h2>
            </div>
            <span className="text-xs text-slate-600 font-medium">
              ITPI Uttar Pradesh Regional Chapter, Lucknow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {convenors.map((c, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#081A3A] text-amber-400 font-black flex items-center justify-center text-sm shadow-xs">
                    {c.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
                  </div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#0F3D8C] border border-blue-200">
                    {c.tag}
                  </span>
                </div>
                <h4 className="font-black text-slate-900 text-sm leading-snug pt-1">
                  {c.name}
                </h4>
                <p className="text-xs font-bold text-[#DC2626]">
                  {c.role}
                </p>
                <p className="text-[11px] text-slate-500">
                  {c.chapter}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          FUNCTIONAL WORKING SUB-COMMITTEES (8 OPERATIONS)
      ======================================================== */}
      <section className="py-14 sm:py-18">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block bg-[#DC2626] text-white px-5 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-2 shadow-xs">
              Operations & Logistics
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#081A3A] tracking-tight">
              Functional Organizing Sub-Committees
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Eight dedicated host operational bodies ensuring clockwork precision across games, hotels, transport, nutrition, and hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workingCommittees.map((comm) => {
              const CommIcon = comm.icon;
              return (
                <div
                  key={comm.id}
                  className="bg-white rounded-lg p-6 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${comm.color}`}>
                        <CommIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                          {comm.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {comm.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                        Key Officers & Team:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {comm.members.map((m, mIdx) => (
                          <span
                            key={mIdx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] font-bold text-[#0F3D8C] flex items-center justify-between">
                    <span>Host Secretariat Lucknow</span>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Active Deployment</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================
          HOST SECRETARIAT CONTACT & ASSISTANCE CARD
      ======================================================== */}
      <section className="pb-16 max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="bg-gradient-to-br from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white rounded-xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-blue-800">
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left max-w-xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-black uppercase tracking-wider">
                Official Host Secretariat Helpdesk
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need Support from UP Organising Committee?
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
                For state contingent travel plans, accommodation queries, fixture schedules, jersey colour registrations, or protocol assistance, reach out directly to the Host Secretariat.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
              <a
                href="mailto:itpisports27@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#081A3A] font-bold text-sm shadow-md hover:bg-amber-300 transition-all"
              >
                <Mail className="w-4 h-4 text-[#DC2626]" />
                <span>itpisports27@gmail.com</span>
              </a>

              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#DC2626] text-white font-bold text-sm shadow-md hover:bg-red-700 transition-all"
              >
                <span>Contact Committee &rarr;</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          NAVIGATION LINKS TO COMPANION PAGES
      ======================================================== */}
      <section className="pb-16 max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/team-itpi/national-office-bearers"
            className="flex items-center justify-between p-5 bg-white rounded-lg border border-slate-200 hover:border-[#0F3D8C] hover:shadow-lg transition-all group"
          >
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Apex Governance</div>
              <div className="text-base font-black text-slate-900 group-hover:text-[#0F3D8C] transition-colors">
                ITPI National Office Bearers &rarr;
              </div>
            </div>
            <Landmark className="w-6 h-6 text-[#0F3D8C] group-hover:scale-110 transition-transform" />
          </Link>

          <Link
            to="/team-itpi/national-sports-committee"
            className="flex items-center justify-between p-5 bg-white rounded-lg border border-slate-200 hover:border-[#DC2626] hover:shadow-lg transition-all group"
          >
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">National Sports Board</div>
              <div className="text-base font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">
                ITPI National Sports Committee &rarr;
              </div>
            </div>
            <Trophy className="w-6 h-6 text-[#DC2626] group-hover:scale-110 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Heritage CTA Bar */}
      <HeritageCtaSection />

    </div>
  );
}
