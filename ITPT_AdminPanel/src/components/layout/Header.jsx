import React from 'react';
import { Menu, ExternalLink } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function Header({ onToggleSidebar }) {
  const { currentUser } = useAdminAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-8 bg-white border-b border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Left side: Hamburger & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0f3d8c] text-white shadow-sm">
            Lucknow 2027
          </span>
          <span className="text-slate-300 text-xs hidden sm:inline">|</span>
          <span className="text-xs font-semibold text-slate-600 hidden sm:inline">
            2nd ITPI National Sports Meet • Organizing Secretariat
          </span>
        </div>
      </div>

      {/* Right side: Quick Links, Profile */}
      <div className="flex items-center gap-3">
        {/* Main website link */}
        <a
          href="https://itpi-sports-frontend-fodq.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0f3d8c] hover:text-[#b70d2b] bg-blue-50/80 hover:bg-blue-100/70 rounded-lg border border-blue-200 transition-colors"
        >
          <span>Main Website</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#0f3d8c]" />
        </a>

        {/* User Mini Profile with Dual Blue/Red Accent */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#0f3d8c] to-[#b70d2b] flex items-center justify-center font-bold text-white text-xs shadow-sm">
            {currentUser?.avatar ||
              (currentUser?.name
                ? currentUser.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                : 'AD')}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-slate-800 leading-none">
              {currentUser?.name || 'Admin'}
            </p>
            <p className="text-[10px] text-[#0f3d8c] font-bold leading-tight mt-0.5">
              {currentUser?.role || 'Secretariat Admin'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
