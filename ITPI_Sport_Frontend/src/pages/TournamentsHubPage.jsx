import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, Users, Calendar, MapPin, ChevronRight, ArrowRight,
  ShieldCheck, CheckCircle2, Search, Filter, Award, X
} from 'lucide-react';
import { TOURNAMENTS_LIST } from '../data/tournamentsData';
import guidelinesHeroBanner from '../assets/images/guidelines_hero_banner.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function TournamentsHubPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTournaments = TOURNAMENTS_LIST.filter(t => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      t.name.toLowerCase().includes(term) ||
      t.format.toLowerCase().includes(term) ||
      t.overview.toLowerCase().includes(term) ||
      t.category.toLowerCase().includes(term) ||
      (t.venue && t.venue.toLowerCase().includes(term))
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={guidelinesHeroBanner}
            alt="ITPI Tournaments Arena Background"
            className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/90 via-[#081A3A]/70 to-[#081A3A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A] via-transparent to-black/20" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">Tournaments</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest mb-2 sm:mb-3 shadow-md">
              <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Official Brochure Disciplines</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Championship Tournaments
            </h1>
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              Complete tournament guidelines, age quotas, ball specifications, and schedule rosters for all games at the Second ITPI National Sports Meet 2027 in Lucknow.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          SEARCH BAR
      ======================================================== */}
      <section className="bg-white border-b border-slate-200 sticky top-16 md:top-20 z-20 shadow-xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search game or rules (e.g. Cricket, Badminton, Table Tennis, Chess)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F3D8C] focus:bg-white focus:border-transparent transition shadow-inner"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200 transition"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          TOURNAMENTS GRID
      ======================================================== */}
      <div className="py-7 sm:py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Quota Callout Box From Official Brochure Scan */}
          <div className="p-5 rounded-lg bg-blue-50 border border-blue-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F3D8C] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-extrabold text-sm text-[#0F3D8C]">
                  Official Chapter Game Participation Quota Directive
                </h4>
                <p className="text-xs text-slate-700 mt-0.5">
                  "One Participant can participate in maximum one game per category. I.e. One participant cannot play more than 2 games apart from cricket. Female participants can play all games."
                </p>
              </div>
            </div>

            <Link
              to="/guidelines"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0F3D8C] text-white text-xs font-bold hover:bg-blue-900 transition shrink-0"
            >
              <span>View Full Guidelines</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredTournaments.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image Banner */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={t.heroImage}
                    alt={t.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-white text-[10px] font-black uppercase tracking-wider shadow-md ${t.badgeColor || 'bg-[#DC2626]'}`}>
                      {t.badge}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                    <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
                      {t.category}
                    </span>
                    <h3 className="font-sans font-black text-lg text-white leading-tight mt-0.5">
                      {t.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {t.overview}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Format:</span>
                      <span className="font-bold text-slate-900 truncate max-w-[200px]" title={t.format}>
                        {t.format}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Dates:</span>
                      <span className="font-bold text-[#0F3D8C]">{t.dates}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Squad:</span>
                      <span className="font-bold text-slate-900">{t.squadSize}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/tournaments/${t.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-[#0F3D8C] text-slate-800 hover:text-white text-xs font-bold transition-all group-hover:bg-[#0F3D8C] group-hover:text-white shadow-xs"
                    >
                      <span>Explore Tournament Rules</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Global Heritage Call To Action */}
      <HeritageCtaSection />

    </div>
  );
}
