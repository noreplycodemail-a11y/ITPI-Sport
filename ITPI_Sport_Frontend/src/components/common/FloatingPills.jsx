import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import {
  ITPI_PHONE_LINK,
  ITPI_PHONE_NUMBER,
  ITPI_WHATSAPP_LINK,
} from '../../constants/contactLinks';

export default function FloatingPills() {
  return (
    <>
      {/* ========================================================
          RIGHT SIDE FLOATING ACTION PILLS
      ======================================================== */}
      <div className="hidden md:flex fixed right-0 top-[48%] -translate-y-1/2 z-30 flex-col gap-3 pointer-events-auto">
        <Link
          to="/register"
          title="Nominate State Contingent"
          aria-label="Nominate State Contingent"
          className="group relative bg-[#DC2626] hover:bg-red-700 text-white font-black text-[10px] sm:text-[11px] tracking-widest uppercase py-3 sm:py-4 px-1.5 sm:px-2 rounded-l-xl shadow-xl shadow-red-950/40 border-l-2 border-y-2 border-red-400 transition-all duration-300 hover:-translate-x-1.5 flex items-center justify-center cursor-pointer"
        >
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="tracking-widest whitespace-nowrap font-extrabold"
          >
            Nominate Team
          </span>
          <span className="absolute inset-y-0 left-0 w-0.5 bg-white opacity-60 group-hover:opacity-100 transition-opacity" />
        </Link>
        <Link
          to="/tournaments"
          title="Explore Tournaments"
          aria-label="Explore Tournaments"
          className="group relative bg-[#DC2626] hover:bg-red-700 text-white font-black text-[10px] sm:text-[11px] tracking-widest uppercase py-3 sm:py-4 px-1.5 sm:px-2 rounded-l-xl shadow-xl shadow-red-950/40 border-l-2 border-y-2 border-red-400 transition-all duration-300 hover:-translate-x-1.5 flex items-center justify-center cursor-pointer"
        >
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="tracking-widest whitespace-nowrap font-extrabold"
          >
            Tournaments
          </span>
          <span className="absolute inset-y-0 left-0 w-0.5 bg-white opacity-60 group-hover:opacity-100 transition-opacity" />
        </Link>
      </div>

      {/* ========================================================
          BOTTOM-RIGHT FLOATING WHATSAPP & CALL BUTTONS
      ======================================================== */}
      <div className="fixed bottom-[5.5rem] right-0 sm:bottom-[5.5rem] sm:right-0 z-40 flex flex-col items-center gap-3 print:hidden">
        <a
          href={ITPI_WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp (${ITPI_PHONE_NUMBER})`}
          title={`WhatsApp: ${ITPI_PHONE_NUMBER}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/30 flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.03 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.31A9.95 9.95 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.12 0-1.48.78-2.21 1.06-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
          </svg>
        </a>

        <a
          href={ITPI_PHONE_LINK}
          aria-label={`Call Secretariat (${ITPI_PHONE_NUMBER})`}
          title={`Call: ${ITPI_PHONE_NUMBER}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#0F3D8C] to-[#081A3A] text-white border border-white/20 shadow-lg shadow-blue-950/35 flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </>
  );
}
