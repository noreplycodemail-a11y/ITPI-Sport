import React from 'react';
import { Link } from 'react-router-dom';
import {
  Quote, Award, MapPin, Calendar, Mail, Phone,
  ArrowRight, ChevronRight, CheckCircle2, ShieldCheck,
  Building2, Users, HeartHandshake, FileText
} from 'lucide-react';
import leaderAnoop from '../assets/images/leader_anoop_kumar.webp';
import chairmanHeroBanner from '../assets/images/chairman_hero_banner.webp';


export default function ChairmansMessagePage() {
  const leadershipPoints = [
    {
      icon: Award,
      title: 'Strategic Thinking in Sports & Planning',
      desc: 'Sports instill qualities essential in urban planning: patience, team alignment, quick tactical adaptation, and calculated decision-making.'
    },
    {
      icon: LandmarkIcon,
      title: 'Heritage Meets Modern Urbanity',
      desc: 'Lucknow offers planners a firsthand study of how a growing capital embraces rapid modern infrastructure while lovingly preserving historic Nawabi identity.'
    },
    {
      icon: HeartHandshake,
      title: 'Pan-India Fellowship',
      desc: 'Bringing together 16 visiting state delegations to create enduring personal and professional bonds that extend well beyond the sports fields.'
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Fair Play',
      desc: 'Every match reminds us that individual achievement gains true meaning only through collective spirit, mutual respect, and ethical play.'
    }
  ];

  const welcomeHighlights = [
    {
      icon: Building2,
      title: 'Lucknow: heritage and living culture',
      description: 'From Bara Imambara and Rumi Darwaza to the banks of the Gomti, Lucknow brings together architectural heritage and contemporary urban life. Its gardens, Chikankari, cuisine, and distinctive tehzeeb make every visit memorable.',
    },
    {
      icon: HeartHandshake,
      title: 'Well-being matters to planners, too',
      description: 'Alongside demanding consultations and professional responsibilities, planners need to make space for their own well-being. Sports renew energy and help build more inclusive, vibrant communities.',
    },
    {
      icon: Users,
      title: 'Friendship across chapters',
      description: 'The meet is a chance to renew old friendships, build connections across regional chapters, and enjoy the fellowship of our profession. Compete with dignity and respect for fellow participants.',
    },
    {
      icon: HeartHandshake,
      title: 'Thanks to everyone who makes it possible',
      description: 'The Chairman extends his appreciation to the organising team, volunteers, and supporters, and wishes everyone spirited competition, warm conversations, and lasting memories.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          PAGE HERO / BREADCRUMB
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        {/* Cinematic Background Image Container */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={chairmanHeroBanner}
            alt="Chairman Leadership Auditorium Backdrop"
            className="w-full h-full object-cover object-center filter brightness-110 contrast-105"
          />
          {/* Lighter Gradient: Preserves text clarity while showing executive stage & skyline lights */}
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
            <span className="text-white font-bold">Chairman's Message</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-red-950/70 border border-red-500/40 text-amber-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3 backdrop-blur-xs">
              <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400" />
              <span>Host Chapter Leadership Address</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Chairman's Welcome Message
            </h1>
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              Official address by <strong>TPr. Anoop Kumar Srivastava</strong>, Chairman, ITPI Uttar Pradesh Regional Chapter, welcoming the urban planning fraternity of India to Lucknow.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN MESSAGE CONTENT SECTION
      ======================================================== */}
      <section className="py-8 sm:py-10 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            
            {/* Left Column: Official Profile Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start flex flex-col items-center">
              <div className="relative w-full max-w-[420px] rounded-xl bg-gradient-to-b from-slate-100 to-white p-4 shadow-xl border border-slate-200 group">
                
                {/* Photo Container */}
                <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-slate-900 shadow-inner">
                  <img
                    src={leaderAnoop}
                    alt="TPr. Anoop Kumar Srivastava - Chairman ITPI UPRC"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 bg-[#DC2626] text-white px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-amber-300" />
                    <span>Host Chapter Chairman</span>
                  </div>

                  {/* Bottom Gradient Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                    <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> Lucknow 2027
                    </span>
                    <h3 className="font-sans font-black text-xl text-white mt-0.5 leading-tight">
                      TPr. Anoop Kumar Srivastava
                    </h3>
                    <p className="text-xs text-slate-300 font-medium">
                      Chairman, ITPI Uttar Pradesh Regional Chapter
                    </p>
                  </div>
                </div>

                {/* Profile Details Card */}
                <div className="mt-4 p-4 rounded-lg bg-red-50/60 border border-red-200/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="text-slate-500">Designation:</span>
                    <span className="text-[#DC2626]">Chairman (UPRC)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-red-200/60 pt-2">
                    <span className="text-slate-500">Event Role:</span>
                    <span>Chief Host &amp; Patron</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-red-200/60 pt-2">
                    <span className="text-slate-500">Host City:</span>
                    <span>Lucknow, Uttar Pradesh</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 border-t border-red-200/60 pt-2">
                    <span className="text-slate-500">Event Dates:</span>
                    <span className="text-[#0F3D8C]">8th – 10th January 2027</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Complete Message Narrative from Brochure */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-[#DC2626] text-xs font-bold uppercase tracking-wider">
                <Quote className="w-3.5 h-3.5" />
                <span>Chairman's Official Address</span>
              </div>

              {/* Large Pull Quote */}
              <div className="relative p-6 rounded-xl bg-slate-900 text-white shadow-xl overflow-hidden">
                <Quote className="absolute right-4 bottom-3 w-20 h-20 text-white/5 pointer-events-none" />
                <p className="text-base sm:text-lg font-bold text-amber-300 italic leading-snug">
                  "Sports bring physical activity, renewed energy and balance into our lives. They strengthen qualities that serve us equally well in planning: teamwork, discipline, strategic thinking, and adaptability."
                </p>
                <div className="mt-3 text-xs text-slate-300 font-semibold">
                  — TPr. Anoop Kumar Srivastava
                </div>
              </div>

              {/* Complete Address Text from Brochure (Page 8) */}
              <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed text-justify">
                <p>
                  <strong>Dear Fellow Planners and Sports Enthusiasts,</strong>
                </p>

                <p>
                  On behalf of the <strong>Institute of Town Planners, India, Uttar Pradesh Regional Chapter</strong>, I warmly welcome you to Lucknow for the <strong>Second ITPI National Sports Meet, from 8–10 January 2027</strong>. It is a pleasure to bring our planning fraternity together in a celebration of sportsmanship, friendship and shared purpose.
                </p>

                <p>
                  Lucknow, the City of Nawabs, welcomes you with its gracious hospitality and timeless charm. From the architectural splendour of the Bara Imambara and Rumi Darwaza to the serene banks of the Gomti, the city offers a beautiful confluence of heritage, culture and contemporary urban life. Its gardens, chikankari craftsmanship, celebrated cuisine and distinctive tehzeeb make every visit memorable. For us as planners, Lucknow also offers an opportunity to reflect on how a growing city can embrace change while preserving its identity.
                </p>

                <p>
                  Our profession calls upon us to envision healthier, more inclusive and vibrant communities. Amid demanding schedules, consultations and responsibilities, we must also make space for our own well-being. Sports bring physical activity, renewed energy and balance into our lives. They strengthen qualities that serve us equally well in planning: teamwork, discipline, strategic thinking, adaptability and respect for others.
                </p>

                <p>
                  This meet is an opportunity to renew old friendships, build connections across regional chapters and enjoy the fellowship of our profession. Every match reminds us that individual effort gains meaning through collective spirit, and that fair play matters as much as the final score.
                </p>

                <p>
                  I extend my best wishes to all participants and my sincere appreciation to the organising team, volunteers and supporters. May these three days bring spirited competition, warm conversations and lasting memories.
                </p>

                <p className="font-bold text-[#0F3D8C]">
                  Welcome to Lucknow. Welcome to the Second ITPI National Sports Meet 2027!
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-amber-50/70 p-5 sm:p-6">
                <div className="mb-4">
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#DC2626]">
                    More from the welcome note
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-black text-slate-900">
                    The spirit behind the meet
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {welcomeHighlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <article
                        key={item.title}
                        className="rounded-lg border border-slate-200/80 bg-white/90 p-4 shadow-sm"
                      >
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0F3D8C]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <h4 className="text-sm font-extrabold leading-snug text-slate-900">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Official Sign-off Box */}
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    TPr. Anoop Kumar Srivastava
                  </h4>
                  <p className="text-xs text-[#DC2626] font-bold">
                    Chairman, ITPI Uttar Pradesh Regional Chapter
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Host Chapter Secretariat, Lucknow
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/about/secretarys-message"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F3D8C] text-white text-xs font-bold hover:bg-[#0A2540] transition"
                  >
                    <span>Secretary's Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          CORE THEMES & VALUE PILLARS
      ======================================================== */}
      <section className="py-7 sm:py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-[11px] font-extrabold text-[#DC2626] uppercase tracking-widest bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              Leadership Perspective
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2.5">
              Four Core Pillars Highlighted by the Chairman
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {leadershipPoints.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-lg bg-white border border-slate-200 shadow-xs hover:border-red-300 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0 group-hover:bg-[#DC2626] group-hover:text-white transition-colors">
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

      {/* ========================================================
          CALL TO ACTION FOOTER BANNER
      ======================================================== */}
      <section className="py-10 bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Join Us at the 2nd ITPI National Sports Meet 2027
            </h3>
            <p className="text-xs sm:text-sm text-blue-200 mt-1">
              Ensure your State Chapter representation across all 9 formal and informal championship events.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/about/origin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/20"
            >
              <span>Origin of ITPI</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DC2626] text-white text-xs font-bold hover:bg-red-700 transition shadow-md shadow-red-950/30"
            >
              <span>Nominate State Squad</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

function LandmarkIcon(props) {
  return <Building2 {...props} />;
}
