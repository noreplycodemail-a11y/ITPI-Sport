import React from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <>
      {/* Subtle Top Route Progress Indicator */}
      <div
        key={`bar-${pathname}`}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[100] h-[3px] bg-gradient-to-r from-[#DC2626] via-amber-400 to-[#0F3D8C] route-progress-bar"
      />

      {/* Smooth Fade + Subtle Upward Slide Page Entrance */}
      <div key={pathname} className="page-transition-enter w-full">
        {children}
      </div>
    </>
  );
}
