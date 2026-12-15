import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, MapPin, Trophy, Users } from 'lucide-react';
import lucknowBanner from '../../assets/images/lucknow_landmarks_banner.webp';
import lucknowMonuments from '../../assets/images/lucknow_monuments.webp';
import lucknowWelcomeCard from '../../assets/images/lucknow_welcome_card.png';

export default function ItpiLucknowSection() {
  return (
    <section
      id="itpi-lucknow"
      className="py-10 sm:py-14 bg-gradient-to-br from-[#081A3A] via-[#102F63] to-[#7F1D1D] border-b-2 border-slate-300 text-white"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Building2 className="w-3.5 h-3.5" />
              <span>Host Chapter</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                ITPI Uttar Pradesh
                <span className="block text-amber-300">Regional Chapter, Lucknow</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
                The Uttar Pradesh Regional Chapter is proud to welcome town planners from across India
                to Lucknow for a celebration of sports, fellowship and professional unity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <CalendarDays className="w-5 h-5 text-amber-300 mb-2" />
                <p className="text-xs text-slate-300">Meet Dates</p>
                <p className="mt-1 font-bold">8–10 January 2027</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <MapPin className="w-5 h-5 text-red-300 mb-2" />
                <p className="text-xs text-slate-300">Host City</p>
                <p className="mt-1 font-bold">Lucknow, Uttar Pradesh</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <Users className="w-5 h-5 text-blue-300 mb-2" />
                <p className="text-xs text-slate-300">Participating Chapters</p>
                <p className="mt-1 font-bold">Across India</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/organising-committee"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                <Trophy className="w-4 h-4" />
                Meet the Organising Team
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/lucknow-guide"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                Explore Lucknow
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-sm">
              <div className="grid grid-cols-5 gap-2">
                <div className="col-span-5 overflow-hidden rounded-xl border border-white/15">
                  <img
                    src={lucknowBanner}
                    alt="Historic Lucknow skyline with Rumi Darwaza and Hussainabad architecture"
                    className="h-52 sm:h-64 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="col-span-5 sm:col-span-2 overflow-hidden rounded-xl border border-white/15">
                  <img
                    src={lucknowMonuments}
                    alt="Lucknow monuments at sunset"
                    className="h-36 sm:h-40 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3 relative isolate overflow-hidden rounded-xl border border-amber-300/30 min-h-36 sm:min-h-40">
                  <img
                    src={lucknowWelcomeCard}
                    alt="Welcome to Lucknow - Where heritage meets a vibrant future"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
