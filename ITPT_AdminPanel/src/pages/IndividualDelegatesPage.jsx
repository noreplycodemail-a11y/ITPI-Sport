import React, { useState } from 'react';
import { 
  UserCheck, Search, Download, 
  Eye, Phone, Mail, Building, Users, BedDouble, 
  Shirt, Trophy, Trash2, X
} from 'lucide-react';
import { useRegistrations } from '../context/RegistrationsContext';
import { SPORTS_MAP } from '../data/adminMockData';

export default function IndividualDelegatesPage() {
  const { registrations, stats, deleteRegistration } = useRegistrations();

  const [activeTab, setActiveTab] = useState('all'); // 'all', 'playing', 'delegate'
  const [selectedSize, setSelectedSize] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDelegate, setSelectedDelegate] = useState(null);

  // Filter only Individual Registrations
  const individualRegistrations = registrations.filter(r => r.type === 'individual');

  const filteredList = individualRegistrations.filter((item) => {
    if (activeTab === 'playing' && item.participationRole !== 'playing') return false;
    if (activeTab === 'delegate' && item.participationRole !== 'delegate') return false;

    if (selectedSize !== 'all' && item.tshirtSize !== selectedSize) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const name = (item.fullName || '').toLowerCase();
      const chapter = (item.chapterCode || item.chapter || '').toLowerCase();
      const itpi = (item.itpiNumber || '').toLowerCase();
      const ref = (item.id || '').toLowerCase();
      const phone = (item.mobile || '').toLowerCase();
      const email = (item.email || '').toLowerCase();
      return name.includes(q) || chapter.includes(q) || itpi.includes(q) || ref.includes(q) || phone.includes(q) || email.includes(q);
    }
    return true;
  });

  // Export Individual Delegates CSV matching frontend form fields
  const handleExportCSV = () => {
    const headers = [
      'Pass Ref ID',
      'Delegate Full Name',
      'ITPI Membership / Roll No',
      'Regional Chapter',
      'Email Address',
      'WhatsApp / Mobile No',
      'Participation Role',
      'T-Shirt Kit Size',
      'Registered Sports Disciplines',
      'Accommodation Required',
      'Registration Date'
    ];

    const rows = filteredList.map(r => [
      r.id,
      `"${r.fullName}"`,
      r.itpiNumber || 'N/A',
      `"${r.chapterCode || r.chapter}"`,
      r.email,
      r.mobile,
      r.participationRole === 'playing' ? 'Playing Athlete' : 'Non-Playing Delegate',
      r.tshirtSize || 'L',
      `"${(r.selectedSports || []).map(s => SPORTS_MAP[s] || s).join(', ')}"`,
      r.accommodation === 'yes' ? 'Yes' : 'No',
      r.submissionDate
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ITPI_Individual_Delegate_Passes_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hotelStayCount = individualRegistrations.filter(r => r.accommodation === 'yes').length;

  return (
    <div className="space-y-6 font-sans">
      {/* Page Title & Action Bar */}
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

      {/* KPI Stats Bar - No Status/Review Fluff */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#0f3d8c] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">TOTAL PASSES</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{stats.individuals}</p>
            <span className="text-[11px] text-slate-400 font-medium">Registered Delegates</span>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-[#0f3d8c]">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#dc2626] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">PLAYING ATHLETES</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{stats.playingAthletes}</p>
            <span className="text-[11px] text-red-700 font-bold">Active Competitors</span>
          </div>
          <div className="p-2.5 rounded-xl bg-red-50 text-[#dc2626]">
            <Trophy className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-purple-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">NON-PLAYING DELEGATES</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{stats.nonPlayingDelegates}</p>
            <span className="text-[11px] text-purple-700 font-bold">Symposium &amp; Guests</span>
          </div>
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-emerald-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">HOTEL ACCOMMODATION</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{hotelStayCount}</p>
            <span className="text-[11px] text-emerald-700 font-bold">Official Stay Required</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
            <BedDouble className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: `All Passes (${stats.individuals})` },
            { id: 'playing', label: `Playing Athletes (${stats.playingAthletes})` },
            { id: 'delegate', label: `Non-Playing (${stats.nonPlayingDelegates})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Search */}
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

      {/* Clean Individual Delegates Table - Pure Form Data */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-bold">PASS ID &amp; DATE</th>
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
                  <td colSpan="9" className="py-12 text-center text-slate-400 text-sm">
                    No individual delegate passes found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredList.map((del) => (
                  <tr key={del.id} className="hover:bg-slate-50 transition-colors">
                    {/* ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-[#0f3d8c]">
                      {del.id}
                      <span className="block text-[10px] text-slate-400 font-sans font-normal mt-0.5">{del.submissionDate}</span>
                    </td>

                    {/* Name & ITPI No */}
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      <div className="font-bold text-sm text-slate-900">{del.fullName}</div>
                      <span className="font-mono text-[11px] text-slate-500">{del.itpiNumber}</span>
                    </td>

                    {/* Chapter */}
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {del.chapterCode || del.chapter}
                      </span>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-4">
                      <div className="text-xs text-slate-700">{del.email}</div>
                      <div className="font-mono text-[11px] text-[#0f3d8c]">{del.mobile}</div>
                    </td>

                    {/* Role */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        del.participationRole === 'playing'
                          ? 'bg-red-50 text-[#dc2626] border border-red-200'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                      }`}>
                        {del.participationRole === 'playing' ? 'Athlete' : 'Delegate'}
                      </span>
                    </td>

                    {/* Kit Size */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-slate-100 text-slate-800">
                        {del.tshirtSize || 'L'}
                      </span>
                    </td>

                    {/* Sports */}
                    <td className="py-3.5 px-4">
                      {del.selectedSports && del.selectedSports.length > 0 ? (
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

                    {/* Stay */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        del.accommodation === 'yes'
                          ? 'bg-blue-50 text-[#0f3d8c] border border-blue-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {del.accommodation === 'yes' ? 'Hotel' : 'Self'}
                      </span>
                    </td>

                    {/* Actions */}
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

      {/* Clean Dossier Modal - Pure Form Details (No Status Action) */}
      {selectedDelegate && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#0f3d8c] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    {selectedDelegate.id}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    Individual Delegate Pass
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
                  {selectedDelegate.fullName}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Submitted on {selectedDelegate.submissionDate}</p>
              </div>

              <button
                onClick={() => setSelectedDelegate(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body: Exact Frontend Fields */}
            <div className="p-6 space-y-4 text-xs">
              {/* Member & Chapter */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">ITPI Membership No</span>
                  <strong className="text-slate-900 text-sm font-mono font-bold block mt-0.5">{selectedDelegate.itpiNumber}</strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Regional Chapter</span>
                  <strong className="text-slate-900 text-sm font-bold block mt-0.5">{selectedDelegate.chapter}</strong>
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Email Address</span>
                  <a href={`mailto:${selectedDelegate.email}`} className="font-bold text-[#0f3d8c] hover:underline flex items-center gap-1 mt-0.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{selectedDelegate.email}</span>
                  </a>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">WhatsApp / Mobile No</span>
                  <a href={`tel:${selectedDelegate.mobile}`} className="font-bold text-slate-900 hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{selectedDelegate.mobile}</span>
                  </a>
                </div>
              </div>

              {/* Role, Size & Stay */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Participation Role</span>
                  <strong className="text-slate-900 text-xs font-bold block mt-1">
                    {selectedDelegate.participationRole === 'playing' ? 'Playing Athlete' : 'Non-Playing Delegate'}
                  </strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Kit T-Shirt Size</span>
                  <strong className="text-slate-900 text-xs font-mono font-bold block mt-1">
                    Size: {selectedDelegate.tshirtSize || 'L'}
                  </strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Accommodation</span>
                  <strong className="text-slate-900 text-xs font-bold block mt-1">
                    {selectedDelegate.accommodation === 'yes' ? 'Hotel Required' : 'Self Arranged'}
                  </strong>
                </div>
              </div>

              {/* Sports */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block text-[10px] font-bold uppercase mb-1.5">
                  Sports Events Registered ({selectedDelegate.selectedSports?.length || 0})
                </span>
                {selectedDelegate.selectedSports && selectedDelegate.selectedSports.length > 0 ? (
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
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  deleteRegistration(selectedDelegate.id);
                  setSelectedDelegate(null);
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
