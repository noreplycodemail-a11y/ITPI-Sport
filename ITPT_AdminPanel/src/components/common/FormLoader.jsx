import React from 'react';

export default function FormLoader({ show, text = 'Saving...' }) {
  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute inset-0 z-30 rounded-[inherit] bg-white/75 backdrop-blur-[1.5px] flex flex-col items-center justify-center gap-3"
    >
      <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[#0f3d8c] border-r-[#dc2626] animate-spin" />
      <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
        {text}
      </span>
    </div>
  );
}
