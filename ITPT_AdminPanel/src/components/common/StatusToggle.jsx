import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function StatusToggle({
  checked,
  onChange,
  disabled = false,
  activeTitle = 'Active • Click to set Inactive',
  inactiveTitle = 'Inactive • Click to set Active',
}) {
  const btnRef = useRef(null);
  const [tooltipPos, setTooltipPos] = useState(null);

  const showTooltip = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltipPos({
      top: rect.top - 8,
      left: rect.left + rect.width / 2,
    });
  };

  const hideTooltip = () => setTooltipPos(null);

  const tooltipText = checked ? activeTitle : inactiveTitle;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        aria-label={tooltipText}
        disabled={disabled}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onClick={() => {
          hideTooltip();
          onChange?.();
        }}
        className={`relative inline-flex items-center w-12 h-6 rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-inner shrink-0 align-middle ${
          checked ? 'bg-[#00b649]' : 'bg-slate-300'
        }`}
      >
        <span
          className={`text-[9px] font-black tracking-tight uppercase select-none ${
            checked ? 'pl-2 text-[#005f24]' : 'ml-auto pr-1.5 text-slate-600'
          }`}
        >
          {checked ? 'ON' : 'OFF'}
        </span>
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
            checked ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </button>

      {tooltipPos &&
        createPortal(
          <div
            role="tooltip"
            style={{ top: tooltipPos.top, left: tooltipPos.left }}
            className="fixed -translate-x-1/2 -translate-y-full z-50 pointer-events-none px-2.5 py-1 rounded-lg bg-[#081A3A] text-white text-[11px] font-semibold whitespace-nowrap shadow-lg"
          >
            {tooltipText}
            <span className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#081A3A]" />
          </div>,
          document.body
        )}
    </>
  );
}
