import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  UserCheck,
  Trophy,
  Users,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { fetchContacts } from '../api/contact.api';
import { fetchTeamLeaders } from '../api/user.api';
import { fetchGames } from '../api/game.api';
import { fetchPlayers } from '../api/player.api';

const formatDate = (value) => {
  if (!value) return 'N/A';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function DashboardPage() {
  const [contacts, setContacts] = useState([]);
  const [leaders, setLeaders] = useState([]);
  const [games, setGames] = useState([]);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      const results = await Promise.allSettled([
        fetchContacts(),
        fetchTeamLeaders(),
        fetchGames(),
        fetchPlayers(),
      ]);

      if (results[0].status === 'fulfilled') setContacts(results[0].value);
      if (results[1].status === 'fulfilled') setLeaders(results[1].value);
      if (results[2].status === 'fulfilled') setGames(results[2].value);
      if (results[3].status === 'fulfilled') setPlayers(results[3].value);
      setLoading(false);
    };
    loadDashboard();
  }, []);

  const activeGamesCount = games.filter((g) => g.isActive).length;

  const cards = [
    {
      to: '/enquiries',
      label: 'Contact Enquiries',
      value: contacts.length,
      sub: 'Helpdesk tickets',
      border: 'border-l-amber-500',
      iconBg: 'bg-amber-50 text-amber-600',
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      to: '/leaders',
      label: 'Registered Leaders',
      value: leaders.length,
      sub: 'Team leaders',
      border: 'border-l-indigo-600',
      iconBg: 'bg-indigo-50 text-indigo-600',
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      to: '/games',
      label: 'Manage Games',
      value: games.length,
      sub: ` Active`,
      border: 'border-l-[#0f3d8c]',
      iconBg: 'bg-blue-50 text-[#0f3d8c]',
      icon: <Trophy className="w-5 h-5" />,
    },
    {
      to: '/players',
      label: 'Manage Players',
      value: players.length,
      sub: 'Registered members',
      border: 'border-l-[#dc2626]',
      iconBg: 'bg-red-50 text-[#dc2626]',
      icon: <Users className="w-5 h-5" />,
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      {/* Minimal Header Banner */}
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#061530] via-[#0f3d8c] to-[#991b1b] p-4 sm:p-7 text-white shadow-lg">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-300 block">
          Organizing Secretariat • Lucknow 2027
        </span>
        <h1 className="font-serif text-lg sm:text-3xl font-black mt-1 tracking-tight leading-snug">
          2nd ITPI National Sports Meet 2027
        </h1>
      </div>

      {/* 4 Sidebar-Aligned Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className={`group p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-slate-200/80 border-l-4 ${card.border} shadow-xs hover:shadow-md transition-all`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate">
                {card.label}
              </span>
              <div className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl shrink-0 ${card.iconBg}`}>
                {card.icon}
              </div>
            </div>
            <div className="mt-1.5 sm:mt-2 h-8 sm:h-9 flex items-center">
              {loading ? (
                <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3d8c] animate-spin" />
              ) : (
                <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
                  {card.value}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">
              <span className="truncate">{card.sub}</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </div>
          </Link>
        ))}
      </div>

      {/* Minimal 2-Column Recent Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Leaders */}
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-serif text-sm sm:text-base font-bold text-slate-900">
              Recent Registered Leaders
            </h2>
            <Link
              to="/leaders"
              className="text-xs font-bold text-[#0f3d8c] hover:underline flex items-center gap-0.5"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="p-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                <Loader2 className="w-4 h-4 animate-spin text-[#0f3d8c]" />
                <span>Loading...</span>
              </div>
            ) : leaders.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">No leaders yet.</p>
            ) : (
              leaders.slice(0, 4).map((l) => (
                <div
                  key={l._id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{l.name}</p>
                    <p className="text-xs text-slate-500 truncate">{l.game?.name || 'N/A'}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {formatDate(l.createdAt)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Enquiries */}
        <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-serif text-sm sm:text-base font-bold text-slate-900">
              Recent Contact Enquiries
            </h2>
            <Link
              to="/enquiries"
              className="text-xs font-bold text-[#0f3d8c] hover:underline flex items-center gap-0.5"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {loading ? (
              <div className="p-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                <Loader2 className="w-4 h-4 animate-spin text-[#0f3d8c]" />
                <span>Loading...</span>
              </div>
            ) : contacts.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">No enquiries yet.</p>
            ) : (
              contacts.slice(0, 4).map((c) => (
                <div
                  key={c._id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{c.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {c.queryTopic || 'General Inquiry'}
                    </p>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {formatDate(c.createdAt)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
