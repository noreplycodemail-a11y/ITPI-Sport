import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Wifi, Waves, Sparkles, Dumbbell, MapPin, ArrowRight } from 'lucide-react';
import ramadaDayImg from '../../assets/images/ramada_day.webp';
import ramadaNightImg from '../../assets/images/ramada_night.webp';
import ramadaBanquetImg from '../../assets/images/ramada_banquet.webp';
import ramadaConferenceImg from '../../assets/images/ramada_conference.webp';
import ramadaQrImg from '../../assets/images/ramada_location_qr.webp';

export default function HotelRamadaSection({ showCta = false }) {
  return (
    <section
      id="hotel-ramada"
      className="bg-slate-50 text-slate-900 py-9 sm:py-12 border-b-2 border-slate-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-8 shadow-sm space-y-6">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Official Delegate Accommodation</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mt-1">
                Your Stay at Hotel Ramada
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#0F3D8C] mt-0.5">
                Ramada by Wyndham Lucknow
              </p>
            </div>
            <div className="text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200 flex items-start gap-2 max-w-md">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">Official Address</span>
                <span>Junabganj, Lucknow–Kanpur Road, Lucknow, Uttar Pradesh – 226401</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Photo Collage (Brochure Page 7 Layout) */}
            <div className="lg:col-span-8 space-y-3 flex flex-col justify-between">
              <div className="rounded-lg overflow-hidden border border-slate-200 shadow-xs aspect-[21/9] bg-slate-100">
                <img
                  src={ramadaDayImg}
                  alt="Ramada by Wyndham Lucknow Daytime Exterior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100">
                  <img
                    src={ramadaNightImg}
                    alt="Ramada Lucknow Illuminated Evening Exterior"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100">
                  <img
                    src={ramadaBanquetImg}
                    alt="Ramada Banquet & Fellowship Dining Hall"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100">
                  <img
                    src={ramadaConferenceImg}
                    alt="Ramada Conference & Planners Meet Hall"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Amenities & Location QR */}
            <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0F3D8C]">
                    Property Highlights
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Set on the Lucknow–Kanpur Road, the property offers comfortable air-conditioned rooms, free Wi-Fi, an outdoor infinity pool, spa, fitness centre and large banquet and conference spaces.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-semibold text-slate-700">
                  <span className="flex items-center gap-1.5 bg-white px-2.5 py-2 rounded-lg border border-slate-200">
                    <Wifi className="w-3.5 h-3.5 text-[#0F3D8C] shrink-0" /> Free Wi-Fi &amp; AC
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-2.5 py-2 rounded-lg border border-slate-200">
                    <Waves className="w-3.5 h-3.5 text-[#0F3D8C] shrink-0" /> Infinity Pool
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-2.5 py-2 rounded-lg border border-slate-200">
                    <Sparkles className="w-3.5 h-3.5 text-[#DC2626] shrink-0" /> Spa &amp; Banquets
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-2.5 py-2 rounded-lg border border-slate-200">
                    <Dumbbell className="w-3.5 h-3.5 text-[#DC2626] shrink-0" /> Fitness Centre
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-br from-[#081A3A] to-[#0F3D8C] text-white flex items-center gap-4 shadow-md">
                <div className="w-20 h-20 rounded-lg bg-white p-1.5 shrink-0">
                  <img
                    src={ramadaQrImg}
                    alt="Scan QR code for Hotel Ramada location"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-amber-300 uppercase tracking-wider text-[10px] block">
                    Hotel Location QR
                  </span>
                  <p className="font-semibold text-white leading-snug">
                    Scan the QR code for the hotel location.
                  </p>
                  <p className="text-[11px] text-blue-200 font-medium">
                     ₹2,500 / person / day
                  </p>
                </div>
              </div>

              {showCta && (
                <Link
                  to="/guidelines"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider transition shadow-sm"
                >
                  <span>View Accommodation Guidelines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
