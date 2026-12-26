import React, { useState } from 'react';
import {
  UserCheck, Search, Download,
  Eye, Phone, Mail, Users, BedDouble,
  Trophy, Trash2
} from 'lucide-react';
import { confirmAction, showSuccess } from '../utils/sweetAlert';

const INITIAL_DELEGATES = [
  {
    id: 'IND-001',
    type: 'individual',
    fullName: 'Aarav Sharma',
    itpiNumber: 'ITPI/UP/1001',
    chapter: 'Uttar Pradesh Chapter',
    chapterCode: 'UP-01',
    email: 'aarav.sharma@example.com',
    mobile: '+91 98765 10001',
    participationRole: 'playing',
    tshirtSize: 'L',
    selectedSports: ['cricket', 'badminton'],
    accommodation: 'yes',
    createdAt: '2025-01-12',
  },
  {
    id: 'IND-002',
    type: 'individual',
    fullName: 'Meera Iyer',
    itpiNumber: 'ITPI/MH/1002',
    chapter: 'Maharashtra Chapter',
    chapterCode: 'MH-02',
    email: 'meera.iyer@example.com',
    mobile: '+91 98765 10002',
    participationRole: 'delegate',
    tshirtSize: 'M',
    selectedSports: [],
    accommodation: 'no',
    createdAt: '2025-01-13',
  },
  {
    id: 'IND-003',
    type: 'individual',
    fullName: 'Rohan Verma',
    itpiNumber: 'ITPI/KA/1003',
    chapter: 'Karnataka Chapter',
    chapterCode: 'KA-03',
    email: 'rohan.verma@example.com',
    mobile: '+91 98765 10003',
    participationRole: 'playing',
    tshirtSize: 'XL',
    selectedSports: ['table-tennis', 'chess'],
    accommodation: 'yes',
    createdAt: '2025-01-14',
  },
  {
    id: 'IND-004',
    type: 'individual',
    fullName: 'Sneha Patil',
    itpiNumber: 'ITPI/TN/1004',
    chapter: 'Tamil Nadu Chapter',
    chapterCode: 'TN-04',
    email: 'sneha.patil@example.com',
    mobile: '+91 98765 10004',
    participationRole: 'delegate',
    tshirtSize: 'S',
    selectedSports: [],
    accommodation: 'no',
    createdAt: '2025-01-15',
  },
];

const SPORTS_MAP = {
  cricket: 'Cricket',
  badminton: 'Badminton',
  'table-tennis': 'Table Tennis',
  chess: 'Chess',
  carrom: 'Carrom',
  golf: 'Golf',
  'tug-of-war': 'Tug of War',
  sudoku: 'Sudoku & Logic',
  marathon: 'Heritage Marathon / Walk',
};

const formatDate = (value) => {
  if (!value) return 'N/A';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function IndividualDelegatesPage() {
  const [delegates, setDelegates] = useState(INITIAL_DELEGATES);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDelegate, setSelectedDelegate] = useState(null);

  const deleteDelegate = async (id) => {
    const confirmed = await confirmAction({
      title: 'Delete Delegate Entry?',
      text: 'This individual delegate entry will be removed.',
    });
    if (!confirmed) return false;
    setDelegates((prev) => prev.filter((d) => (d._id || d.id) !== id));
    showSuccess('Deleted!', 'Delegate entry removed.');
    return true;
  };

  // Derived stats
  const total = delegates.length;
  const playingCount = delegates.filter((d) => d.participationRole === 'playing').length;
  const delegateCount = delegates.filter((d) => d.participationRole === 'delegate').length;
  const hotelStayCount = delegates.filter((d) => d.accommodation === 'yes').length;

  // Filtered list
  const filteredList = delegates.filter((item) => {
    if (activeTab === 'playing' && item.participationRole !== 'playing') return false;
    if (activeTab === 'delegate' && item.participationRole !== 'delegate') return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const fields = [item.fullName, item.chapterCode, item.chapter, item.itpiNumber, item._id, item.mobile, item.email];
    return fields.some((f) => (f || '').toLowerCase().includes(q));
  });

  // CSV export
  const handleExportCSV = () => {
    const headers = [
      'Sr. No.', 'Delegate Full Name', 'ITPI Membership / Roll No',
      'Regional Chapter', 'Email Address', 'WhatsApp / Mobile No',
      'Participation Role', 'T-Shirt Kit Size', 'Registered Sports Disciplines',
      'Accommodation Required', 'Registration Date'
    ];

    const rows = filteredList.map((r, idx) => [
      idx + 1,
      `"${r.fullName}"`,
      r.itpiNumber || 'N/A',
      `"${r.chapterCode || r.chapter}"`,
      r.email,
      r.mobile,
      r.participationRole === 'playing' ? 'Playing Athlete' : 'Non-Playing Delegate',
      r.tshirtSize || 'L',
      `"${(r.selectedSports || []).map((s) => SPORTS_MAP[s] || s).join(', ')}"`,
      r.accommodation === 'yes' ? 'Yes' : 'No',
      formatDate(r.createdAt),
    ]);

    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `ITPI_Individual_Delegate_Passes_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-[#dc2626]" />
            <span>Individual Delegate Passes</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Individual athlete registrations, sports entries, and official delegate accreditation passes.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold transition-all cursor-pointer shadow-xs w-fit"
        >
          <Download className="w-4 h-4 text-[#0f3d8c]" />
          <span>Export Passes (CSV)</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="TOTAL PASSES" value={total} sub="Registered Delegates" color="blue" icon={<Users className="w-5 h-5" />} />
        <StatCard label="PLAYING ATHLETES" value={playingCount} sub="Active Competitors" color="red" icon={<Trophy className="w-5 h-5" />} />
        <StatCard label="NON-PLAYING DELEGATES" value={delegateCount} sub="Symposium & Guests" color="purple" icon={<UserCheck className="w-5 h-5" />} />
        <StatCard label="HOTEL ACCOMMODATION" value={hotelStayCount} sub="Official Stay Required" color="emerald" icon={<BedDouble className="w-5 h-5" />} />
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: `All Passes (${total})` },
            { id: 'playing', label: `Playing Athletes (${playingCount})` },
            { id: 'delegate', label: `Non-Playing (${delegateCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, chapter, ITPI no..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0f3d8c]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200/80 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#0c2251] border-b border-blue-950 text-white uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-bold whitespace-nowrap">SR. NO.</th>
                <th className="py-3.5 px-4 font-bold">DATE</th>
                <th className="py-3.5 px-4 font-bold">DELEGATE NAME &amp; ITPI NO</th>
                <th className="py-3.5 px-4 font-bold">REGIONAL CHAPTER</th>
                <th className="py-3.5 px-4 font-bold">CONTACT</th>
                <th className="py-3.5 px-4 font-bold text-center">ROLE</th>
                <th className="py-3.5 px-4 font-bold text-center">SIZE</th>
                <th className="py-3.5 px-4 font-bold">SPORTS</th>
                <th className="py-3.5 px-4 font-bold text-center">STAY</th>
                <th className="py-3.5 px-4 font-bold text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-slate-400 text-sm">
                    No individual delegate passes found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredList.map((del, idx) => (
                  <tr key={del._id || del.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">
                      {idx + 1}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600 whitespace-nowrap">
                      {formatDate(del.createdAt)}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-sm text-slate-900">{del.fullName}</div>
                      <span className="font-mono text-[11px] text-slate-500">{del.itpiNumber}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {del.chapterCode || del.chapter}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-xs text-slate-700">{del.email}</div>
                      <div className="font-mono text-[11px] text-[#0f3d8c]">{del.mobile}</div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        del.participationRole === 'playing'
                          ? 'bg-red-50 text-[#dc2626] border border-red-200'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                      }`}>
                        {del.participationRole === 'playing' ? 'Athlete' : 'Delegate'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-slate-100 text-slate-800">
                        {del.tshirtSize || 'L'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {del.selectedSports?.length > 0 ? (
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {del.selectedSports.map((s) => (
                            <span key={s} className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                              {SPORTS_MAP[s] || s}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">Non-playing</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        del.accommodation === 'yes'
                          ? 'bg-blue-50 text-[#0f3d8c] border border-blue-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {del.accommodation === 'yes' ? 'Hotel' : 'Self'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedDelegate(del)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#0f3d8c]" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selectedDelegate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0f3d8c] border border-blue-200">
                    Individual Delegate Pass
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
                  {selectedDelegate.fullName}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Submitted on {formatDate(selectedDelegate.createdAt)}</p>
              </div>

              <button
                onClick={() => setSelectedDelegate(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <InfoBox label="ITPI Membership No">
                  <strong className="text-slate-900 text-sm font-mono font-bold">{selectedDelegate.itpiNumber}</strong>
                </InfoBox>
                <InfoBox label="Regional Chapter">
                  <strong className="text-slate-900 text-sm font-bold">{selectedDelegate.chapter}</strong>
                </InfoBox>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InfoBox label="Email Address">
                  <a href={`mailto:${selectedDelegate.email}`} className="font-bold text-[#0f3d8c] hover:underline flex items-center gap-1 truncate">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{selectedDelegate.email}</span>
                  </a>
                </InfoBox>
                <InfoBox label="WhatsApp / Mobile No">
                  <a href={`tel:${selectedDelegate.mobile}`} className="font-bold text-slate-900 hover:underline flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{selectedDelegate.mobile}</span>
                  </a>
                </InfoBox>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <InfoBox label="Participation Role">
                  <strong className="text-slate-900 text-xs font-bold">
                    {selectedDelegate.participationRole === 'playing' ? 'Playing Athlete' : 'Non-Playing Delegate'}
                  </strong>
                </InfoBox>
                <InfoBox label="Kit T-Shirt Size">
                  <strong className="text-slate-900 text-xs font-mono font-bold">
                    Size: {selectedDelegate.tshirtSize || 'L'}
                  </strong>
                </InfoBox>
                <InfoBox label="Accommodation">
                  <strong className="text-slate-900 text-xs font-bold">
                    {selectedDelegate.accommodation === 'yes' ? 'Hotel Required' : 'Self Arranged'}
                  </strong>
                </InfoBox>
              </div>

              <InfoBox label={`Sports Events Registered (${selectedDelegate.selectedSports?.length || 0})`}>
                {selectedDelegate.selectedSports?.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDelegate.selectedSports.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#0f3d8c] border border-blue-200 shadow-2xs">
                        {SPORTS_MAP[s] || s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-400 italic">No sports disciplines selected (Non-playing delegate entry)</span>
                )}
              </InfoBox>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={async () => {
                  const deleted = await deleteDelegate(selectedDelegate._id || selectedDelegate.id);
                  if (deleted) setSelectedDelegate(null);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Entry</span>
              </button>
              <button
                onClick={() => setSelectedDelegate(null)}
                className="px-5 py-2 rounded-xl bg-[#0f3d8c] hover:bg-[#0a2c66] text-white text-xs font-bold cursor-pointer transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Small reusable helper components
function StatCard({ label, value, sub, color, icon }) {
  const colorMap = {
    blue: { border: 'border-l-[#0f3d8c]', bg: 'bg-blue-50', text: 'text-[#0f3d8c]', subText: 'text-slate-400' },
    red: { border: 'border-l-[#dc2626]', bg: 'bg-red-50', text: 'text-[#dc2626]', subText: 'text-red-700' },
    purple: { border: 'border-l-purple-600', bg: 'bg-purple-50', text: 'text-purple-700', subText: 'text-purple-700' },
    emerald: { border: 'border-l-emerald-600', bg: 'bg-emerald-50', text: 'text-emerald-700', subText: 'text-emerald-700' },
  };
  const c = colorMap[color];

  return (
    <div className={`p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 ${c.border} flex items-center justify-between`}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
        <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{value}</p>
        <span className={`text-[11px] font-medium ${c.subText}`}>{sub}</span>
      </div>
      <div className={`p-2.5 rounded-xl ${c.bg} ${c.text}`}>{icon}</div>
    </div>
  );
}

function InfoBox({ label, children }) {
  return (
    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
      <span className="text-slate-400 block text-[10px] font-bold uppercase">{label}</span>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}