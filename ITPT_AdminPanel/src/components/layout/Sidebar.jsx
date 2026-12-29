import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ShieldCheck, UserCheck, MessageSquare,
  LogOut, X, PanelLeftOpen, Trophy, Users, MapPin, UserCircle
} from 'lucide-react';
import logoImg from '../../assets/images/logo.png';
import { logout, getUser } from '../../api/auth';
import { confirmAction } from '../../utils/sweetAlert';
import { useBusy } from '../../context/BusyContext';
// import { logout, getUser } from '../api/auth';

// Local current user (replace with real auth when wired up)
// const CURRENT_USER = {
//   name: 'Admin Secretariat',
//   role: 'Tournament Administrator',
//   avatar: 'AD',
// };

export default function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapsed }) {
  const navigate = useNavigate();
  const { isBusy } = useBusy();
  const CURRENT_USER = getUser()
  if(!CURRENT_USER) {
    navigate('/login', { replace: true });
  }

  const handleLogout = async () => {
    if (isBusy) return;
    const confirmed = await confirmAction({
      title: 'Sign Out?',
      text: 'Are you sure you want to end your admin session?',
      confirmText: 'Yes, Sign Out',
      icon: 'question',
    });
    if (!confirmed) return;
    logout();
    navigate('/login', { replace: true });
  };

  const isAdmin = CURRENT_USER?.role === 'Admin';

  const navItems = isAdmin
    ? [
        { to: '/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
        {
          to: '/enquiries',
          label: 'Contact Enquiries',
          icon: MessageSquare,
          
        },
        {
          to: '/leaders',
          label: 'Registered Leaders',
          icon: UserCheck,
         
        },
        {
          to: '/games',
          label: 'Manage Games',
          icon: Trophy,
        },
        {
          to: '/regions',
          label: 'Manage Regions',
          icon: MapPin,
        },
        {
          to: '/players',
          label: 'Manage Players',
          icon: Users,
        },
        {
          to: '/profile',
          label: 'View Profile',
          icon: UserCircle,
        },
      ]
    : [
        {
          to: '/players',
          label: 'My Team Players',
          icon: Users,
        },
        {
          to: '/profile',
          label: 'View Profile',
          icon: UserCircle,
        },
      ];

  const hideOnCollapse = isCollapsed ? 'lg:hidden' : '';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col ${
          isCollapsed ? 'w-72 lg:w-20' : 'w-72'
        } bg-gradient-to-b from-[#061530] via-[#091f48] to-[#040e24] text-white border-r border-blue-900/30 transition-all duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Brand Header */}
        <div className={`flex items-center gap-3.5 py-5 border-b border-white/10 bg-black/20 ${
          isCollapsed ? 'px-4 lg:justify-center' : 'px-6'
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-white p-2 shadow-lg flex items-center justify-center shrink-0 border border-blue-200/20">
            <img src={logoImg} alt="ITPI Emblem" className="w-full h-full object-contain" />
          </div>
          <div className={hideOnCollapse}>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Admin Secretariat
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h1 className="font-serif text-lg font-black text-white leading-tight">
              ITPI Sports 2027
            </h1>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden ml-auto p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleCollapsed}
            className="hidden lg:flex ml-auto p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <X className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3.5 py-5 space-y-1.5 overflow-y-auto">
          <div className={`px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200/40 ${hideOnCollapse}`}>
            Tournament Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={(e) => {
                  if (isBusy) {
                    e.preventDefault();
                    return;
                  }
                  onClose && onClose();
                }}
                title={isCollapsed ? item.label : undefined}
                aria-disabled={isBusy}
                className={({ isActive }) =>
                  `flex items-center ${
                    isCollapsed ? 'lg:justify-center lg:px-0' : 'justify-between'
                  } gap-2 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                    isBusy ? 'pointer-events-none opacity-60' : ''
                  } ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0f3d8c] to-[#1d4ed8] text-white font-bold shadow-lg shadow-blue-900/40 border-l-4 border-amber-400'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`flex items-center gap-3 min-w-0 ${
                      isCollapsed ? 'lg:justify-center' : ''
                    }`}>
                      <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-amber-300' : 'text-blue-300/80'
                      }`} />
                      <span className={`whitespace-nowrap ${hideOnCollapse}`}>{item.label}</span>
                    </div>
                    {item.badge && !isCollapsed && (
                      <span className={`shrink-0 whitespace-nowrap leading-none text-[10px] px-2 py-1 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.badgeColor || 'bg-blue-950/80 text-blue-200 border border-blue-800'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User & Logout */}
        <div className={`p-4 border-t border-white/10 bg-black/25 ${isCollapsed ? 'lg:px-2' : ''}`}>
          <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/10 border border-white/10 mb-2 ${
            isCollapsed ? 'lg:justify-center' : ''
          }`}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-red-500 flex items-center justify-center font-black text-[#061530] text-xs shadow-md">
              {CURRENT_USER.avatar}
            </div>
            <div className={`flex-1 min-w-0 ${hideOnCollapse}`}>
              <p className="text-xs font-bold text-white truncate">{CURRENT_USER.name}</p>
              <p className="text-[10px] text-blue-200/70 truncate">{CURRENT_USER.role}</p>
            </div>
            <ShieldCheck className={`w-4 h-4 text-emerald-400 shrink-0 ${hideOnCollapse}`} />
          </div>

          <button
            onClick={handleLogout}
            title={isCollapsed ? 'Sign Out Session' : undefined}
            className={`w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-300 hover:text-white hover:bg-rose-900/40 rounded-xl transition-colors border border-rose-500/20 cursor-pointer ${
              isCollapsed ? 'lg:px-0' : ''
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className={hideOnCollapse}>Sign Out Session</span>
          </button>
        </div>
      </aside>
    </>
  );
}