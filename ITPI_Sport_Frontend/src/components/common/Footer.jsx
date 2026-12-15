import React from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy, Mail, Phone, MapPin, Calendar, Heart, ArrowRight,
  ChevronRight, Activity, CircleDot, Crown, Target, Footprints
} from 'lucide-react';
import codeCrafterLogo from '../../assets/images/CodeCrafterLogo.webp';
import { ITPI_OFFICE_MAP_URL, ITPI_PHONE_LINK, ITPI_PHONE_NUMBER, ITPI_WHATSAPP_LINK } from '../../constants/contactLinks';
import logo from '../../assets/images/logo.webp';

export default function Footer() {
  return (
    <footer className="bg-[#081A3A] text-slate-300 text-sm border-t-4 border-[#DC2626] print:hidden">
      {/* ========================================================
          MAIN 4-COLUMN FOOTER CONTAINER
      ======================================================== */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-x-12 xl:gap-x-14">

          {/* COLUMN 1: IDENTITY & HISTORY */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md shrink-0">
                <img
                  src={logo}
                  alt="ITPI Logo"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white tracking-tight uppercase text-base sm:text-lg leading-tight">
                  ITPI SPORTS MEET 2027
                </span>
                <span className="text-[11px] text-blue-200 font-bold uppercase tracking-wider mt-0.5">
                  Uttar Pradesh Regional Chapter
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-blue-100 leading-relaxed text-justify">
              The Second National Sports Meet for Urban Planners of India brings together 16 state contingents to strengthen professional fellowship, encourage physical fitness, and celebrate the rich architectural and cultural heritage of Lucknow.
            </p>

            <div className="pt-0.5 text-xs sm:text-[13px] text-amber-300 font-semibold italic">
              "Muskuraiye, Aap Lucknow Mein Hain!"
            </div>

            {/* Social Media & WhatsApp Links */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/itpisports/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow ITPI Sports on Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={ITPI_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp (+91 98719 87360)"
                title="WhatsApp: +91 98719 87360"
                className="w-9 h-9 rounded-lg bg-[#25D366] text-white flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.03 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.31A9.95 9.95 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.12 0-1.48.78-2.21 1.06-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded bg-[#DC2626]" />
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-300">
              <li><Link to="/" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Home</span></Link></li>
              <li><Link to="/about/origin" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Origin of ITPI</span></Link></li>
              <li><Link to="/about/chairmans-message" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Chairman's Message</span></Link></li>
              <li><Link to="/about/secretarys-message" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Secretary's Message</span></Link></li>
              <li><Link to="/guidelines" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Championship Guidelines</span></Link></li>
              <li><Link to="/publications" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Publications &amp; Resources</span></Link></li>
              <li><Link to="/team-itpi/national-office-bearers" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Team ITPI Leadership</span></Link></li>
              <li><Link to="/gallery" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Photo Gallery</span></Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-slate-500" /><span>Contact Secretariat</span></Link></li>
              <li><Link to="/register" className="hover:text-[#DC2626] font-bold transition-colors flex items-center gap-1.5"><ChevronRight className="w-3.5 h-3.5 text-[#DC2626]" /><span className="text-white hover:text-[#DC2626]">Register Team</span></Link></li>
            </ul>
          </div>

          {/* COLUMN 3: SPORTS DISCIPLINES */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded bg-[#0F3D8C] border border-blue-400" />
              Sports Disciplines
            </h4>
            <ul className="space-y-3 sm:space-y-3.5 text-xs sm:text-[13px] text-slate-300">
              <li>
                <Link to="/tournaments/cricket-men" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <Trophy className="w-4 h-4 text-[#DC2626] shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Cricket (Men &amp; Women)</span>
                </Link>
              </li>
              <li>
                <Link to="/tournaments/badminton" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <Activity className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Badminton (7 Categories)</span>
                </Link>
              </li>
              <li>
                <Link to="/tournaments/table-tennis" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <CircleDot className="w-4 h-4 text-amber-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Table Tennis (Singles/Doubles)</span>
                </Link>
              </li>
              <li>
                <Link to="/tournaments/chess" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <Crown className="w-4 h-4 text-purple-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Chess (FIDE Rapid 6-Round)</span>
                </Link>
              </li>
              <li>
                <Link to="/tournaments/carrom" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <Target className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Carrom &amp; Golf Invitational</span>
                </Link>
              </li>
              <li>
                <Link to="/tournaments/marathon" className="hover:text-amber-300 transition-colors flex items-center gap-2.5 py-0.5 group">
                  <Footprints className="w-4 h-4 text-rose-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>Heritage 5K Marathon &amp; Tug of War</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: HEADQUARTERS & DESK */}
          <div className="lg:col-span-3 space-y-3 lg:pl-6 xl:pl-10">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded bg-[#DC2626]" />
              Organizing Secretariat
            </h4>

            <div className="space-y-2 text-xs sm:text-[13px] text-slate-300">
              <a
                href={ITPI_OFFICE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-amber-300 hover:underline underline-offset-2 transition-colors"
                aria-label="View ITPI Uttar Pradesh Regional Chapter on Google Maps"
              >
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <p className="leading-snug text-xs sm:text-[13px]">
                  Institute of Town Planners, India – Uttar Pradesh Regional Chapter, Lucknow – 226001, Uttar Pradesh, India
                </p>
              </a>

              <a href={ITPI_PHONE_LINK} className="flex items-center gap-2 hover:text-amber-300 hover:underline underline-offset-2 transition-colors">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-white font-semibold text-xs sm:text-[13px]">{ITPI_PHONE_NUMBER}</span>
              </a>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:itpisports27@gmail.com" className="hover:text-amber-300 font-semibold text-blue-200 transition-colors text-xs sm:text-[13px]">itpisports27@gmail.com</a>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-white text-xs sm:text-[13px]">8th – 10th January 2027</span>
                  <span className="text-[11px] text-blue-300">(Official Dates)</span>
                </div>
              </div>

              <div className="pt-0.5">
                <Link to="/register" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded transition-all">
                  Register Contingent <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================
          BOTTOM COPYRIGHT & CREDITS BAR
      ======================================================== */}
      <div className="border-t border-blue-900/80 bg-gradient-to-r from-[#081A3A] via-[#0B2446] to-[#123B70] py-3 text-xs text-slate-400">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-center md:text-left">
            &copy; 2027 <strong>Institute of Town Planners, India (ITPI UP Chapter)</strong>. All Rights Reserved.
          </p>

          {/* Designed and Developed by CodeCrafter */}
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-xs text-slate-300 font-medium">
              Designed &amp; Developed by
            </span>
            <a
              href="https://codecrafter.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center hover:opacity-90 transition-opacity"
              title="CodeCrafter Web Solutions"
            >
              <img
                src={codeCrafterLogo}
                alt="CodeCrafter Web Solutions"
                width={83}
                height={28}
                loading="lazy"
                decoding="async"
                className="h-6 sm:h-7 w-auto object-contain hover:brightness-110 transition-all inline-block cursor-pointer"
              />
            </a>
          </div>

          <div className="flex items-center gap-3 text-xs text-blue-200">
            <Link to="/sports" className="hover:text-white transition-colors">Rules</Link>
            <span>•</span>
            <Link to="/contingents" className="hover:text-white transition-colors">16 States</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
