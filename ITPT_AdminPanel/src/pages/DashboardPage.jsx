import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, ShieldCheck, UserCheck, MessageSquare, 
  ArrowRight, Users, Building, CheckCircle2, Clock, 
  XCircle, ChevronRight, Eye 
} from 'lucide-react';
import { useRegistrations } from '../context/RegistrationsContext';
import { SPORTS_MAP } from '../data/adminMockData';

export default function DashboardPage() {
  const { registrations, enquiries, stats } = useRegistrations();

  const chapterList = registrations.filter(r => r.type === 'chapter');
  const individualList = registrations.filter(r => r.type === 'individual');

  const totalAthletesInChapters = chapterList.reduce((acc, r) => acc + (parseInt(r.squadSize) || 0), 0);

  // Recent 5 entries across nominations and passes
  const recentRegistrations = [...registrations]
    .sort((a, b) => new Date(b.submissionDate || 0) - new Date(a.submissionDate || 0))
    .slice(0, 5);

  // Recent 4 enquiries
  const recentEnquiries = [...enquiries]
    .slice(0, 4);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Hero Welcome Card in Signature Royal Navy + Crimson Gradient */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#061530] via-[#0f3d8c] to-[#991b1b] p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Organizing Secretariat • Lucknow 2027</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            2nd ITPI National Sports Meet 2027
          </h1>
        </div>

        {/* Decorative Watermark */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />
      </div>

      {/* 4 Clean Metric Cards matching real frontend fields */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: State Chapters */}
        <Link 
          to="/chapter-nominations" 
          className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#0f3d8c] hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">STATE CHAPTERS</span>
            <div className="p-2 rounded-xl bg-blue-50 text-[#0f3d8c] group-hover:scale-110 transition-transform">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">{stats.chapters} <span className="text-sm font-sans font-normal text-slate-400">/ 16</span></p>
            <span className="text-[11px] text-slate-500 font-medium flex items-center justify-between mt-0.5">
              <span>State Delegations</span>
              <span className="text-[#0f3d8c] group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </div>
        </Link>

        {/* Card 2: Squad Athletes */}
        <Link 
          to="/chapter-nominations" 
          className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-indigo-600 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">SQUAD ATHLETES</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">{totalAthletesInChapters}</p>
            <span className="text-[11px] text-slate-500 font-medium flex items-center justify-between mt-0.5">
              <span>In Nominated Squads</span>
              <span className="text-indigo-600 group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </div>
        </Link>

        {/* Card 3: Individual Delegates */}
        <Link 
          to="/individual-delegates" 
          className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#dc2626] hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">INDIVIDUAL PASSES</span>
            <div className="p-2 rounded-xl bg-red-50 text-[#dc2626] group-hover:scale-110 transition-transform">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">{stats.individuals}</p>
            <span className="text-[11px] text-slate-500 font-medium flex items-center justify-between mt-0.5">
              <span>{stats.playingAthletes} Athletes • {stats.nonPlayingDelegates} Guests</span>
              <span className="text-[#dc2626] group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </div>
        </Link>

        {/* Card 4: Helpdesk Enquiries */}
        <Link 
          to="/enquiries" 
          className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-amber-500 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">SECRETARIAT INQUIRIES</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">{stats.totalEnquiries}</p>
            <span className="text-[11px] text-amber-700 font-bold flex items-center justify-between mt-0.5">
              <span>Direct Public Helpdesk</span>
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </div>
        </Link>
      </div>

      {/* Two-Column Grid: Recent Registrations & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Recent Registrations Feed (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0f3d8c]" />
                <span>Recent Contingents &amp; Registrations</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Latest submissions from State Chapters and Individual Delegates.
              </p>
            </div>
            <Link 
              to="/chapter-nominations"
              className="text-xs font-bold text-[#0f3d8c] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4 font-bold">Ref ID</th>
                  <th className="py-3 px-4 font-bold">Applicant / Chapter</th>
                  <th className="py-3 px-4 font-bold text-center">Type</th>
                  <th className="py-3 px-4 font-bold">Disciplines</th>
                  <th className="py-3 px-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentRegistrations.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#0f3d8c]">
                      {item.id}
                      <span className="block text-[10px] text-slate-400 font-sans font-normal">{item.submissionDate}</span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">
                        {item.type === 'chapter' ? item.chapter : item.fullName}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.type === 'chapter' ? `Manager: ${item.managerName}` : item.chapter}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.type === 'chapter'
                          ? 'bg-blue-50 text-[#0f3d8c] border border-blue-200'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                      }`}>
                        {item.type === 'chapter' ? `Chapter (${item.squadSize})` : (item.participationRole === 'playing' ? 'Athlete' : 'Delegate')}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                        {item.selectedSports?.length || 0} Sports Nominated
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Link
                        to={item.type === 'chapter' ? '/chapter-nominations' : '/individual-delegates'}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                      >
                        <Eye className="w-3 h-3 text-[#0f3d8c]" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Recent Contact Enquiries (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-600" />
                <span>Helpdesk Inquiries</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Public tickets awaiting secretariat reply.
              </p>
            </div>
            <Link 
              to="/enquiries"
              className="text-xs font-bold text-[#0f3d8c] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 space-y-3">
            {recentEnquiries.length === 0 ? (
              <p className="text-slate-400 text-center py-6 text-xs">No inquiries logged.</p>
            ) : (
              recentEnquiries.map((enq) => (
                <Link
                  key={enq.ticketNo || enq.id}
                  to="/enquiries"
                  className="block p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-200 transition-all group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#0f3d8c]">
                      {enq.ticketNo || enq.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {enq.date}
                    </span>
                  </div>

                  <div className="font-bold text-xs text-slate-900 mt-1.5 group-hover:text-[#0f3d8c] transition-colors">
                    {enq.fullName}
                  </div>

                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-white text-slate-700 border border-slate-200">
                    {enq.queryTopic}
                  </span>

                  <p className="text-slate-600 text-[11px] line-clamp-1 mt-1.5">
                    {enq.message || 'No message text provided'}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
