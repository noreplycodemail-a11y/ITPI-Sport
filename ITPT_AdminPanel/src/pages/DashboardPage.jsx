import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, UserCheck, MessageSquare,
  Users, Building, ChevronRight, Eye
} from 'lucide-react';

// ── Inline data ──────────────────────────────────────────────
const CHAPTER_DATA = [
  { id: 'CH-001', type: 'chapter', chapter: 'Uttar Pradesh Chapter', managerName: 'Ramesh Kumar Singh', squadSize: 24, selectedSports: ['cricket', 'badminton', 'athletics'], submissionDate: '2025-01-12' },
  { id: 'CH-002', type: 'chapter', chapter: 'Maharashtra Chapter', managerName: 'Priya Deshmukh', squadSize: 18, selectedSports: ['football', 'table-tennis', 'chess'], submissionDate: '2025-01-14' },
  { id: 'CH-003', type: 'chapter', chapter: 'Karnataka Chapter', managerName: 'Suresh Nair', squadSize: 12, selectedSports: ['badminton', 'volleyball'], submissionDate: '2025-01-15' },
  { id: 'CH-004', type: 'chapter', chapter: 'Tamil Nadu Chapter', managerName: 'Lakshmi Narayanan', squadSize: 20, selectedSports: ['cricket', 'kabaddi', 'athletics'], submissionDate: '2025-01-16' },
];

const INDIVIDUAL_DATA = [
  { id: 'IND-001', type: 'individual', fullName: 'Aarav Sharma', chapter: 'Uttar Pradesh Chapter', participationRole: 'playing', selectedSports: ['cricket', 'badminton'], submissionDate: '2025-01-12' },
  { id: 'IND-002', type: 'individual', fullName: 'Meera Iyer', chapter: 'Maharashtra Chapter', participationRole: 'delegate', selectedSports: [], submissionDate: '2025-01-13' },
  { id: 'IND-003', type: 'individual', fullName: 'Rohan Verma', chapter: 'Karnataka Chapter', participationRole: 'playing', selectedSports: ['football', 'athletics'], submissionDate: '2025-01-14' },
  { id: 'IND-004', type: 'individual', fullName: 'Sneha Patil', chapter: 'Tamil Nadu Chapter', participationRole: 'delegate', selectedSports: [], submissionDate: '2025-01-15' },
];

const ENQUIRIES_DATA = [
  { id: 'TKT-001', ticketNo: 'TKT-001', fullName: 'Rahul Mehta', queryTopic: 'Registration Help', message: 'I am unable to complete my team registration. The payment page keeps timing out.', date: '2025-01-12' },
  { id: 'TKT-002', ticketNo: 'TKT-002', fullName: 'Anita Desai', queryTopic: 'Accommodation & Hotel Bookings', message: 'We need 4 twin-sharing rooms for our Karnataka squad from 18th to 21st.', date: '2025-01-13' },
  { id: 'TKT-003', ticketNo: 'TKT-003', fullName: 'Vikram Rao', queryTopic: 'Sports Rules & Discipline Regulations', message: 'Please clarify the age eligibility criteria for the athletics under-25 category.', date: '2025-01-14' },
  { id: 'TKT-004', ticketNo: 'TKT-004', fullName: 'Sunita Kulkarni', queryTopic: 'Sponsorship & Exhibition Stalls', message: 'Our company is interested in a 3x3 exhibition stall. Kindly share the sponsorship brochure.', date: '2025-01-15' },
];

export default function DashboardPage() {
  // Combined registrations for recent feed
  const registrations = [...CHAPTER_DATA, ...INDIVIDUAL_DATA];

  // Derived stats
  const totalChapters = CHAPTER_DATA.length;
  const totalIndividuals = INDIVIDUAL_DATA.length;
  const playingAthletes = INDIVIDUAL_DATA.filter((d) => d.participationRole === 'playing').length;
  const nonPlayingDelegates = INDIVIDUAL_DATA.filter((d) => d.participationRole === 'delegate').length;
  const totalSquadAthletes = CHAPTER_DATA.reduce((acc, r) => acc + (parseInt(r.squadSize) || 0), 0);

  // Recent 5 registrations sorted by date
  const recentRegistrations = [...registrations]
    .sort((a, b) => new Date(b.submissionDate) - new Date(a.submissionDate))
    .slice(0, 5);

  // Recent 4 enquiries
  const recentEnquiries = ENQUIRIES_DATA.slice(0, 4);

  return (
    <div className="space-y-6 font-sans">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#061530] via-[#0f3d8c] to-[#991b1b] p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Organizing Secretariat • Lucknow 2027</span>
          </div>
          <h1 className="font-serif text-2xl  sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            2nd ITPI National Sports Meet 2027
          </h1>
        </div>
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          to="/chapter-nominations"
          label="STATE CHAPTERS"
          value={totalChapters}
          suffix="/ 16"
          sub="State Delegations"
          color="blue"
          icon={<Building className="w-4 h-4" />}
        />
        <MetricCard
          to="/chapter-nominations"
          label="SQUAD ATHLETES"
          value={totalSquadAthletes}
          sub="In Nominated Squads"
          color="indigo"
          icon={<Users className="w-4 h-4" />}
        />
        <MetricCard
          to="/individual-delegates"
          label="INDIVIDUAL PASSES"
          value={totalIndividuals}
          sub={`${playingAthletes} Athletes • ${nonPlayingDelegates} Guests`}
          color="red"
          icon={<UserCheck className="w-4 h-4" />}
        />
        <MetricCard
          to="/enquiries"
          label="SECRETARIAT INQUIRIES"
          value={ENQUIRIES_DATA.length}
          sub="Direct Public Helpdesk"
          color="amber"
          icon={<MessageSquare className="w-4 h-4" />}
        />
      </div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Registrations */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
          <SectionHeader
            icon={<ShieldCheck className="w-5 h-5 text-[#0f3d8c]" />}
            title="Recent Contingents & Registrations"
            subtitle="Latest submissions from State Chapters and Individual Delegates."
            linkTo="/chapter-nominations"
          />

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
                        {item.type === 'chapter'
                          ? `Chapter (${item.squadSize})`
                          : item.participationRole === 'playing' ? 'Athlete' : 'Delegate'}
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

        {/* Recent Enquiries */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
          <SectionHeader
            icon={<MessageSquare className="w-5 h-5 text-amber-600" />}
            title="Helpdesk Inquiries"
            subtitle="Public tickets awaiting secretariat reply."
            linkTo="/enquiries"
          />

          <div className="p-4 space-y-3">
            {recentEnquiries.length === 0 ? (
              <p className="text-slate-400 text-center py-6 text-xs">No inquiries logged.</p>
            ) : (
              recentEnquiries.map((enq) => (
                <Link
                  key={enq.ticketNo}
                  to="/enquiries"
                  className="block p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-200 transition-all group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#0f3d8c]">{enq.ticketNo}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{enq.date}</span>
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

// ── Reusable helpers ─────────────────────────────────────────
function MetricCard({ to, label, value, suffix, sub, color, icon }) {
  const colorMap = {
    blue:   { border: 'border-l-[#0f3d8c]',  bg: 'bg-blue-50',   text: 'text-[#0f3d8c]',  arrow: 'text-[#0f3d8c]' },
    indigo: { border: 'border-l-indigo-600', bg: 'bg-indigo-50', text: 'text-indigo-600', arrow: 'text-indigo-600' },
    red:    { border: 'border-l-[#dc2626]',  bg: 'bg-red-50',    text: 'text-[#dc2626]',  arrow: 'text-[#dc2626]' },
    amber:  { border: 'border-l-amber-500',  bg: 'bg-amber-50',  text: 'text-amber-700',  arrow: 'text-amber-700' },
  };
  const c = colorMap[color];

  return (
    <Link
      to={to}
      className={`group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 ${c.border} hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
        <div className={`p-2 rounded-xl ${c.bg} ${c.text} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div className="mt-2">
        <p className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
          {value}
          {suffix && <span className="text-sm font-sans font-normal text-slate-400"> {suffix}</span>}
        </p>
        <span className="text-[11px] text-slate-500 font-medium flex items-center justify-between mt-0.5">
          <span>{sub}</span>
          <span className={`${c.arrow} group-hover:translate-x-0.5 transition-transform`}>→</span>
        </span>
      </div>
    </Link>
  );
}

function SectionHeader({ icon, title, subtitle, linkTo }) {
  return (
    <div className="p-5 border-b border-slate-100 flex items-center justify-between">
      <div>
        <h2 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
          {icon}
          <span>{title}</span>
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>
      <Link to={linkTo} className="text-xs font-bold text-[#0f3d8c] hover:underline flex items-center gap-1">
        <span>View All</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}