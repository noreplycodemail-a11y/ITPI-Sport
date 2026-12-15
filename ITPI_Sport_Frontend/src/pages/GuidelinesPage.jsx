import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, AlertCircle, Building2, CreditCard, Users, 
  CheckCircle2, ArrowRight, FileText, ChevronRight, Landmark,
  Trophy, Activity, Award, Check, Shirt, AlertTriangle,
  HeartPulse, UserCheck, Utensils, Ban
} from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';
import HeritageCtaSection from '../components/common/HeritageCtaSection';
import guidelinesHeroBanner from '../assets/images/guidelines_hero_banner.webp';
import guidelinesSpotlight from '../assets/images/guidelines_spotlight.webp';

export default function GuidelinesPage() {
  const bank = EVENT_DETAILS.bankDetails;
  const fees = EVENT_DETAILS.fees;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          PAGE HERO / BREADCRUMB
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        {/* Cinematic Background Image Container */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={guidelinesHeroBanner}
            alt="Common Championship Guidelines Stadium Arena Background"
            className="w-full h-full object-cover object-center filter brightness-110 contrast-105"
          />
          {/* Lighter Gradient: Reduced darkness so stadium lights and trophy shine brightly */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/85 via-[#081A3A]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/50 via-transparent to-black/15" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">Championship Guidelines</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest mb-2 sm:mb-3 shadow-md">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Official Brochure Regulations</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Common Championship Guidelines
            </h1>
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              Mandatory tournament regulations, eligibility criteria, category quotas, sponsor rules, and fee structures issued by the Organizing Committee.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN GUIDELINES CONTENT (Strictly from Official Brochure)
      ======================================================== */}
      <div className="py-7 sm:py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Official Document Header Badge */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-block bg-[#DC2626] text-white px-6 py-2 rounded-xl font-extrabold uppercase tracking-wider text-sm sm:text-base shadow-md">
              COMMON CHAMPIONSHIP GUIDELINES
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
              Second National Sports Meet for Urban Planners of India • Lucknow 2027
            </p>
          </div>

          {/* Spotlight Directive Feature Card with 3D Visual */}
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-md overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Mascot PlanVeer Directive Image */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[340px] aspect-square rounded-lg overflow-hidden bg-slate-900 shadow-md border-2 border-slate-100 group">
                  <img
                    src={guidelinesSpotlight}
                    alt="PlanVeer Mascot with Championship Guidelines & Rules"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute top-3 left-3 bg-[#0F3D8C]/90 backdrop-blur-md text-white border border-white/20 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                    <span>Official Brochure Directive</span>
                  </div>

                  {/* Bottom Caption Pill */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white text-center">
                    <span className="text-xs font-bold text-amber-300">
                      Mascot PlanVeer • Fair Play Ambassador
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Directive Highlights */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0F3D8C] text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Fair Play &amp; Compliance Charter</span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  Rules of Engagement for All State Delegations
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                  The Organizing Committee of the 2nd ITPI National Sports Meet 2027 in Lucknow has established comprehensive tournament directives to ensure fair competition, ethical sportsmanship, seamless hospitality, and athlete well-being across all 16 participating State Chapters.
                </p>

                {/* 4 Quick Stat Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="text-lg font-black text-[#0F3D8C] block">16</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">State Chapters</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="text-lg font-black text-[#DC2626] block">9</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Disciplines</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="text-lg font-black text-emerald-600 block">₹ 2,000</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Fee per Head</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                    <span className="text-lg font-black text-amber-600 block">4 Days</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Hospitality</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Balanced 2-Column Paired Rows (Guarantees Equal Ending on Both Sides) */}
          <div className="space-y-8">
            
            {/* ========================================================
                ROW 1: ELIGIBILITY (LEFT) & REGISTRATION CHARGES (RIGHT)
            ======================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* BLOCK 1: Contingent Eligibility & Application Submission */}
              <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F3D8C] flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                        Eligibility &amp; Contingent Nominations
                      </h3>
                      <span className="text-[11px] text-slate-500 font-medium">Official Chapter Guidelines</span>
                    </div>
                  </div>

                  <ul className="space-y-3.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Eligibility:</strong> Participation is intended for eligible members of the town planning fraternity representing their respective state contingents; the organising committee must confirm the precise eligibility criteria.
                      </span>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Team Names &amp; Colored Jerseys:</strong> Each CHAPTER team shall have a name and Colored Jerseys for the game.
                      </span>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Contingent Leadership:</strong> Every contingent shall nominate a team manager / captain and provide verified participant details.
                      </span>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Authorised Submissions:</strong> Applications must be submitted through the chapter chairperson only duly signed by chairperson and sports coordinator.
                      </span>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Small Chapters Joint Teams:</strong> Teams have the flexibility to form a single team comprising members from more than one regional chapter, only in case the chapter whose registered members are less than 30.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Hospitality Period Callout aligned at bottom */}
                <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5">
                  <Utensils className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-800 leading-relaxed text-justify">
                    <strong>Hospitality Period:</strong> The organizer will provide all meals and hospitality as per the itinerary from <strong>8th January 2027 to 11th January 2027</strong>.
                  </p>
                </div>
              </div>

              {/* BLOCK 4: Official Registration Charges & Hotel Accommodation */}
              <div className="lg:col-span-5 bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-5 h-full">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                    Financial Directive
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    Registration &amp; Accommodation Charges
                  </h3>
                </div>

                <div className="space-y-3 flex-1 flex flex-col justify-center">
                  <div className="p-4 rounded-lg bg-red-50/70 border border-red-200/80">
                    <span className="text-xs font-bold text-[#DC2626] uppercase block">
                      ITPI Member Registration Fee
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                      ₹ 2,000/
                      <span className="text-xs font-normal text-slate-500 ml-1">/ person</span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-1.5 leading-relaxed text-justify">
                      <strong>All Playing / Non Playing ITPI members</strong> accompanying the team must register for the event with a charge of <strong>Rs 2,000/</strong>. This will not include hotel accommodation on double sharing basis and all meals.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200/80">
                    <span className="text-xs font-bold text-[#0F3D8C] uppercase block">
                      Hotel Accommodation Charge
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                      ₹ 2,500/-
                      <span className="text-xs font-normal text-slate-500 ml-1">/ person / day</span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-1.5 leading-relaxed text-justify">
                      The hotel accommodation charge will be <strong>2500/- per person per day on twin sharing basis</strong>.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200/80 space-y-1.5">
                    <span className="text-xs font-bold text-amber-800 uppercase block">
                      Spouse &amp; Children Participation Policy
                    </span>
                    <p className="text-[11px] text-slate-700 leading-relaxed text-justify">
                      <strong>Spouse Fee:</strong> Any member attending with their spouse shall pay an additional registration fee of <strong>₹4,000</strong>, along with <strong>₹2,500 per day for 4 days</strong> towards the spouse's participation.
                    </p>
                    <p className="text-[11px] text-slate-700 leading-relaxed text-justify">
                      <strong>Children Policy:</strong> Only one room will be allotted to the couple; any additional room expenses for children shall be borne entirely by the couple.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================================
                ROW 2: SPORTS QUOTAS (LEFT) & BANK + SPONSORS (RIGHT)
            ======================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* BLOCK 2: Sports Categories & Participation Quotas */}
              <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-5 h-full">
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                        Sports Categorization &amp; Participation Quotas
                      </h3>
                      <span className="text-[11px] text-slate-500 font-medium">3 Core Disciplines &amp; Limits</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs sm:text-[13px] font-bold text-slate-800">
                      All the sports are divided into three categories:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-extrabold text-slate-400 block uppercase">Category 1</span>
                        <h4 className="font-bold text-sm text-slate-900 mt-0.5">1. Cricket</h4>
                        <p className="text-[11px] text-slate-500 mt-1">T20 Men &amp; Women Matches</p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-extrabold text-slate-400 block uppercase">Category 2</span>
                        <h4 className="font-bold text-sm text-slate-900 mt-0.5">2. Team Games</h4>
                        <p className="text-[11px] text-slate-500 mt-1">Badminton &amp; Table Tennis</p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="text-[10px] font-extrabold text-slate-400 block uppercase">Category 3</span>
                        <h4 className="font-bold text-sm text-slate-900 mt-0.5">3. Individual Games</h4>
                        <p className="text-[11px] text-slate-500 mt-1">Chess &amp; Carom</p>
                      </div>
                    </div>

                    {/* EXACT BLUE CALLOUT BOX FROM PHOTO */}
                    <div className="p-5 rounded-lg bg-[#0F3D8C] text-white shadow-md space-y-1.5 border border-blue-900">
                      <div className="flex items-center gap-2 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Participation Rule &amp; Women Exemption</span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                        One Participant can participate in maximum one game per category. I.e. One participant cannot play more than 2 games apart from cricket. Female participants can play all games.
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 pt-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                    <span>
                      <strong>Informal Games:</strong> Informal games will only be meant as fillers and points will not be counted for the Championship trophy.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                    <span>
                      <strong>Sport-wise Announcements:</strong> Equipment provision, playing surfaces, clothing requirements, reporting times and match formats will be announced sport-wise.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                    <span>
                      <strong>Schedule &amp; Fixture Changes:</strong> Fixture changes due to weather, safety, venue conditions or registration volume may be made by the tournament committee.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F3D8C] shrink-0 mt-0.5" />
                    <span>
                      <strong>Official Directions:</strong> All participants must follow event-specific competition rules and directions issued by authorised officials.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Right Side Stack: Bank Account + Sponsor Guidelines */}
              <div className="lg:col-span-5 flex flex-col gap-8 h-full">
                {/* BLOCK 5: Official Bank Remittance Account */}
                <div className="bg-gradient-to-br from-[#081A3A] to-[#0F3D8C] text-white rounded-xl p-6 sm:p-8 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Official Remittance Account
                    </span>
                    <Building2 className="w-5 h-5 text-amber-300" />
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase">Account Name</span>
                      <span className="font-extrabold text-xs sm:text-sm block leading-snug">{bank.accountName}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">Account Number</span>
                        <span className="font-mono font-bold text-sm text-amber-300">{bank.accountNo}</span>
                      </div>
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">IFSC Code</span>
                        <span className="font-mono font-bold text-sm text-amber-300">{bank.ifsc}</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="text-white/60 block text-[10px] uppercase">Bank &amp; Branch</span>
                      <span className="font-semibold text-slate-200">{bank.bank}, {bank.branch}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">PAN Number</span>
                        <span className="font-mono text-[11px] text-slate-200">{bank.pan}</span>
                      </div>
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">GSTIN / UAN</span>
                        <span className="font-mono text-[11px] text-slate-200">{bank.gstUan}</span>
                      </div>
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase">Receipt Mail</span>
                        <span className="font-mono text-[11px] text-slate-200 break-all">{bank.emailForReceipts}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <Link
                      to="/register"
                      className="w-full py-2.5 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                    >
                      <span>Nominate State Contingent</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* BLOCK 6: Sponsor Regulations & Penalties */}
                <div className="flex-1 bg-white rounded-xl p-6 sm:p-7 border border-red-200 shadow-sm flex flex-col justify-between space-y-3.5">
                  <div className="flex items-center gap-2 text-[#DC2626]">
                    <Ban className="w-4 h-4 shrink-0" />
                    <h4 className="font-extrabold text-sm uppercase tracking-wide">
                      Sponsor Guidelines &amp; Team Disqualification
                    </h4>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
                    <li className="flex items-start gap-2">
                      <AlertCircle className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                      <span>
                        Sponsors accompanying individual teams shall not be provided any facility, accommodation, food and advertisement etc. by the Host Chapter.
                      </span>
                    </li>

                    <li className="flex items-start gap-2 text-red-900 bg-red-50 p-3 rounded-lg border border-red-200">
                      <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                      <span>
                        <strong>Strict Penalty:</strong> Sponsors accompanying teams, if found guilty of any misconduct, bad behavior against any organizing committee team, ITPI Sports committee members, ITPI Members etc. <strong>the respective team accompanying that sponsor shall be disqualified at all levels and all sports games</strong>.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ========================================================
                ROW 3: CODE OF CONDUCT (LEFT) & MEDICAL RESPONSIBILITY (RIGHT)
                Equal Bottom Ending Alignment
            ======================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* BLOCK 3: Sportsmanship, Conduct & Zero-Tolerance Disciplinary Rules */}
              <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 h-full">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                      Code of Conduct &amp; Disciplinary Authority
                    </h3>
                    <span className="text-[11px] text-slate-500 font-medium">Strict Compliance Protocol</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify flex-1 flex flex-col justify-center">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Sportsmanship &amp; Fair Play:</strong> Sportsmanship, respectful conduct and fair play are mandatory. Harassment, abusive behaviour and interference with officials may lead to disciplinary review.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>
                      <strong>Zero Tolerance for Misconduct:</strong> Misconduct by anyone against Organizers / ITPI UP Chapter sports committee / Umpires and Referees, is strictly forbidden and ITPI UP Chapter Sports Committee is authorized to take strong action against members / participants / accompanying members or teams in case of any misbehavior.
                    </span>
                  </li>
                </ul>
              </div>

              {/* BLOCK 7: Medical Responsibility & Accessibility */}
              <div className="lg:col-span-5 bg-white rounded-xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 h-full">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F3D8C] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900 leading-tight">
                      Medical Responsibility &amp; Disclosures
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">Health &amp; Safety Protocol</span>
                  </div>
                </div>

                <ul className="space-y-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify flex-1 flex flex-col justify-between">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      Participants should disclose any relevant medical or accessibility requirements to the designated organiser through the appropriate private channel.
                    </span>
                  </li>

                  <li className="flex items-start gap-2 text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Injury Disclaimer:</strong> ITPI UP Chapter does not hold any responsibility for any injury caused to any player during the game. All cautionary arrangements and necessary medical care in case of accidents must be ensured by individual team and shall be their sole responsibility.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

          </div>

        </div>
      </div>

      <HeritageCtaSection />
    </div>
  );
}
