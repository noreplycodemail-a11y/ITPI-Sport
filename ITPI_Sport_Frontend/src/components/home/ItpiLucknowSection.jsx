import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Trophy,
} from 'lucide-react';
import officeBuildingImg from '../../assets/images/itpilko.webp';
import guestHouseRoomImg from '../../assets/images/itpilko2.webp';
import lucknowMonumentsImg from '../../assets/images/lucknow_monuments.webp';

const UPRC_GOMTI_NAGAR_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=ITPI+Guest+House+Vikas+Khand+1+Gomti+Nagar+Lucknow+226010';

export default function ItpiLucknowSection() {
  return (
    <section
      id="itpi-lucknow"
      className="py-10 sm:py-14 bg-gradient-to-br from-[#081A3A] via-[#0F3168] to-[#7F1D1D] border-b-2 border-slate-300 text-white relative overflow-hidden"
    >
      {/* Subtle Background Ambient Glows */}
      <div className="pointer-events-none -top-24 -left-24 absolute w-80 h-80 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none -bottom-24 -right-24 absolute w-96 h-96 rounded-full bg-red-500/15 blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* LEFT 6 COLUMNS: ITPI UPRC Office Details & Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-400/35 text-red-300 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Building2 className="w-3.5 h-3.5 text-red-900" />
              <span>Host Chapter Secretariat &amp; Office</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.12]">
                ITPI Uttar Pradesh
                <span className="block  drop-shadow-sm mt-1">
                  Regional Chapter Office
                </span>
              </h2>
              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-xl">
                Representing town and regional planners across Uttar Pradesh, the
                ITPI UP Regional Chapter Office &amp; Guest House in Gomti Nagar,
                Lucknow serves as the permanent regional headquarters coordinating
                the Second ITPI National Sports Meet 2027.
              </p>
            </div>

            {/* Office Address, Phone & Email Cards */}
            <div className="space-y-3">
              <a
                href={UPRC_GOMTI_NAGAR_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 p-4 backdrop-blur-sm transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#DC2626]/90 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-300 block">
                    Chapter Office &amp; Guest House Address
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white leading-snug mt-0.5 group-hover:text-red-200 transition-colors">
                    Captain Pandey Chowk, Vikas Khand 1, Gomti Nagar, Lucknow – 226010, Uttar Pradesh
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-white shrink-0 mt-1" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+915222302521"
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 p-3.5 backdrop-blur-sm transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-red-500/20 border border-red-400/30 text-red-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">
                      Office Landline
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-white">
                      +91 522 2302 521
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:uprc@itpi.in"
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 p-3.5 backdrop-blur-sm transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-300/30 text-blue-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block">
                      Chapter Email
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-white">
                      uprc@itpi.in
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/team-itpi/organising-committee-members"
                className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B91C1C]"
              >
                <Trophy className="w-4 h-4" />
                <span>Meet the Organising Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={UPRC_GOMTI_NAGAR_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                <MapPin className="w-3.5 h-3.5 text-red-400" />
                <span>Office Directions</span>
              </a>
            </div>
          </div>

          {/* RIGHT 6 COLUMNS: Architectural Bento Photo Showcase */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/20 bg-white/10 p-2.5 sm:p-3 shadow-2xl backdrop-blur-sm space-y-2.5">
              {/* Primary Hero Photo: ITPI Office Building Exterior */}
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-slate-900 group">
                <img
                  src={officeBuildingImg}
                  alt="ITPI Uttar Pradesh Regional Chapter Office & Guest House Building, Gomti Nagar, Lucknow"
                  width={723}
                  height={960}
                  className="h-56 sm:h-68 lg:h-72 w-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#DC2626] text-white text-[10px] font-black uppercase tracking-wider mb-1">
                    ITPI UPRC Headquarters
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white leading-tight">
                    ITPI Office &amp; Guest House, Gomti Nagar,Lucknow.
                  </h3>
                  
                </div>
              </div>

              {/* Bottom 2-Column Row: Guest House Suite + Host City Heritage Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="relative overflow-hidden rounded-lg border border-white/15 bg-slate-900 group h-40 sm:h-44">
                  <img
                    src={guestHouseRoomImg}
                    alt="ITPI Guest House Suite Room at Gomti Nagar Lucknow"
                    width={960}
                    height={723}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                    <span className="text-[10px] font-bold uppercase tracking-wider  block">
                      Chapter Guest House
                    </span>
                    <p className="text-xs font-extrabold text-white leading-snug">
                      Delegate Suite &amp; Hospitality
                    </p>
                  </div>
                </div>

                <Link
                  to="/experience-lucknow"
                  className="relative overflow-hidden rounded-lg border border-red-700/50 bg-slate-900 group h-40 sm:h-44 block"
                >
                  <img
                    src={lucknowMonumentsImg}
                    alt="Welcome to Lucknow Heritage"
                    width={960}
                    height={536}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081A3A]/90 via-[#081A3A]/45 to-black/20" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider  block">
                      Welcome to Lucknow
                    </span>
                    
                    <span className="text-[11px] font-semibold italic text-slate-200 block mt-0.5">
                      "Muskuraiye, Aap Lucknow Mein Hain!"
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
