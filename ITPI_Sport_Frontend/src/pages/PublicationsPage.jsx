import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Download, FileText, ChevronRight, Trophy,
  CheckCircle2, ExternalLink, ArrowRight, Users, CalendarDays
} from 'lucide-react';
import brochureCover from '../assets/images/gallery_opening_ceremony.webp';
import publicationsHeroBanner from '../assets/images/publications_hero_banner.webp';
import HeritageCtaSection from '../components/common/HeritageCtaSection';

export default function PublicationsPage() {
  const brochureUrl =
    '/ITPI_Sports_Meet.pdf';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative bg-[#081A3A] text-white py-7 sm:py-20 border-b-4 border-[#DC2626] overflow-hidden">
        {/* Background Image with Rich Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={publicationsHeroBanner}
            alt="Publications Hero Banner"
            className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081A3A]/95 via-[#081A3A]/80 to-[#081A3A]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A] via-transparent to-black/30" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-blue-200/90 mb-2 sm:mb-4 drop-shadow-sm flex-wrap">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-white font-bold">Publications &amp; Resources</span>
          </nav>

          <div className="max-w-3xl drop-shadow-md space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#DC2626] text-white text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-md">
              <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Official Secretariat Documents &bull; 2027</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight drop-shadow-lg">
              Publications &amp; Resources
            </h1>
            
            <p className="hidden sm:block mt-3 text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-md">
              The official brochure is the central guide to the 2nd ITPI National Sports Meet 2027 in Lucknow.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          OFFICIAL BROCHURE
      ======================================================== */}
      <section className="py-6 sm:py-9">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <article className="grid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
            <div className="relative min-h-[280px] overflow-hidden bg-[#081A3A] sm:min-h-[380px] lg:min-h-[500px]">
              <img
                src={brochureCover}
                alt="Opening ceremony at the 2nd ITPI National Sports Meet"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/90 via-[#081A3A]/15 to-[#081A3A]/10" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/35 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur-sm sm:left-7 sm:top-7">
                <FileText className="h-3.5 w-3.5 text-amber-300" />
                Official 2027 Brochure
              </div>
              <div className="absolute bottom-6 left-5 right-5 text-white sm:bottom-8 sm:left-7 sm:right-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  Lucknow • 8–10 January 2027
                </span>
                <h2 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
                  One complete guide to the National Sports Meet
                </h2>
              </div>
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DC2626]">
                <BookOpen className="h-3.5 w-3.5" />
                Official Event Publication
              </div>
              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
                2nd ITPI National Sports Meet 2027
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Get the official event brochure for the national gathering of
                town planners in Lucknow. It brings the meet information,
                competition details, and delegate guidance together in one
                reference document.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-center">
                  <CalendarDays className="mx-auto h-4 w-4 text-[#0F3D8C]" />
                  <span className="mt-1.5 block text-[10px] font-bold leading-snug text-slate-700 sm:text-xs">
                    3-day programme
                  </span>
                </div>
                <div className="rounded-xl border border-red-100 bg-red-50/70 p-3 text-center">
                  <Trophy className="mx-auto h-4 w-4 text-[#DC2626]" />
                  <span className="mt-1.5 block text-[10px] font-bold leading-snug text-slate-700 sm:text-xs">
                    9 disciplines
                  </span>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3 text-center">
                  <Users className="mx-auto h-4 w-4 text-amber-700" />
                  <span className="mt-1.5 block text-[10px] font-bold leading-snug text-slate-700 sm:text-xs">
                    Delegate guide
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Inside the brochure
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[
                    'Welcome messages and meet overview',
                    'Sports formats, rules, and participation details',
                    'Three-day programme and event highlights',
                    'Registration, fees, and accommodation information',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <a
                  href={brochureUrl}
                  download="ITPI_Sports_Meet_Brochure_v16.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#081A3A] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#DC2626]"
                >
                  <Download className="h-4 w-4" />
                  Download Official PDF
                </a>
                <a
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#0F3D8C]"
                >
                  Preview PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ========================================================
          OFFICIAL SECRETARIAT ASSISTANCE BANNER
      ======================================================== */}
      <section className="pb-16 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#081A3A] via-[#0F3D8C] to-[#081A3A] text-white rounded-xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-blue-800">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="space-y-2 text-center lg:text-left max-w-xl">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                Official Circulation Desk
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need more information about the event?
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Contact the Host Secretariat for questions about the official brochure or the 2nd ITPI National Sports Meet.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#081A3A] hover:bg-amber-300 font-bold text-xs uppercase tracking-wider shadow-md transition-all"
              >
                <span>Contact Secretariat</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage CTA Bar */}
      <HeritageCtaSection />

    </div>
  );
}
