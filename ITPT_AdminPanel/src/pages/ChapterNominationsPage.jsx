import React, { useState } from 'react';
import { 
  ShieldCheck, Search, Download, 
  Eye, Phone, Mail, Building, Users, BedDouble, 
  Trophy, Trash2, X
} from 'lucide-react';
import { useRegistrations } from '../context/RegistrationsContext';
import { SPORTS_MAP } from '../data/adminMockData';

export default function ChapterNominationsPage() {
  const { registrations, stats, deleteRegistration } = useRegistrations();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(null);

  // Filter only Chapter Nominations
  const chapterRegistrations = registrations.filter(r => r.type === 'chapter');

  const filteredList = chapterRegistrations.filter((item) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const manager = (item.managerName || '').toLowerCase();
      const chapter = (item.chapter || '').toLowerCase();
      const code = (item.chapterCode || '').toLowerCase();
      const itpi = (item.itpiNumber || '').toLowerCase();
      const ref = (item.id || '').toLowerCase();
      const phone = (item.mobile || '').toLowerCase();
      const email = (item.email || '').toLowerCase();
      return manager.includes(q) || chapter.includes(q) || code.includes(q) || itpi.includes(q) || ref.includes(q) || phone.includes(q) || email.includes(q);
    }
    return true;
  });

  // Export Chapter CSV matching frontend form fields
  const handleExportCSV = () => {
    const headers = [
      'Ref ID',
      'ITPI Regional Chapter',
      'Chapter Secretary / Manager Name',
      'Manager ITPI Roll / Membership No',
      'Manager WhatsApp / Mobile No',
      'Official Chapter Email',
      'Expected Squad Size',
      'Nominated Sports Disciplines',
      'Accommodation Required',
      'Submission Date'
    ];

    const rows = filteredList.map(r => [
      r.id,
      `"${r.chapter}"`,
      `"${r.managerName}"`,
      r.itpiNumber || 'N/A',
      r.mobile,
      r.email || '',
      r.squadSize,
      `"${(r.selectedSports || []).map(s => SPORTS_MAP[s] || s).join(', ')}"`,
      r.accommodation === 'yes' ? 'Yes' : 'No',
      r.submissionDate
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ITPI_State_Chapter_Nominations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hotelStayCount = chapterRegistrations.filter(r => r.accommodation === 'yes').length;
  const totalSquadAthletes = chapterRegistrations.reduce((acc, r) => acc + (parseInt(r.squadSize) || 0), 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Page Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#0f3d8c]" />
            <span>State Chapter Nominations</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Official team manager submissions, contingent squad compositions, and sports nominations across 16 ITPI State Chapters.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold transition-all cursor-pointer shadow-xs w-fit"
        >
          <Download className="w-4 h-4 text-[#0f3d8c]" />
          <span>Export Chapter Rosters (CSV)</span>
        </button>
      </div>

      {/* KPI Stats Bar - No Status/Review Fluff */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#0f3d8c] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">CHAPTERS NOMINATED</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{stats.chapters} / 16</p>
            <span className="text-[11px] text-slate-400 font-medium">State Delegations</span>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-[#0f3d8c]">
            <Building className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-indigo-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">TOTAL SQUAD ATHLETES</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{totalSquadAthletes}</p>
            <span className="text-[11px] text-slate-400 font-medium">In Nominated Squads</span>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-emerald-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">HOTEL ACCOMMODATION</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{hotelStayCount}</p>
            <span className="text-[11px] text-emerald-700 font-bold">Chapters Requesting Stay</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
            <BedDouble className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm">
        <span className="text-xs font-bold text-slate-700">
          All Submitted Chapters ({chapterRegistrations.length})
        </span>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapter, manager, mobile, ref ID..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0f3d8c]"
          />
        </div>
      </div>

      {/* Clean Chapter Nominations Table - Pure Form Data */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-bold">REF</th>
                <th className="py-3.5 px-4 font-bold">REGIONAL CHAPTER</th>
                <th className="py-3.5 px-4 font-bold">SECRETARY / MANAGER</th>
                <th className="py-3.5 px-4 font-bold text-center">SQUAD</th>
                <th className="py-3.5 px-4 font-bold">SPORTS</th>
                <th className="py-3.5 px-4 font-bold text-center">STAY</th>
                <th className="py-3.5 px-4 font-bold text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400 text-sm">
                    No chapter nominations found matching the search.
                  </td>
                </tr>
              ) : (
                filteredList.map((chapter) => (
                  <tr key={chapter.id} className="hover:bg-slate-50 transition-colors">
                    {/* Ref */}
                    <td className="py-3.5 px-4 font-mono font-bold text-[#0f3d8c]">
                      {chapter.id}
                      <span className="block text-[10px] text-slate-400 font-sans font-normal mt-0.5">{chapter.submissionDate}</span>
                    </td>

                    {/* Regional Chapter */}
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      <div className="font-bold text-sm text-slate-900">{chapter.chapter}</div>
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-600">
                        {chapter.chapterCode}
                      </span>
                    </td>

                    {/* Manager / Secretary */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-800">{chapter.managerName}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5 flex-wrap">
                        {chapter.itpiNumber && <span className="font-mono text-slate-600">{chapter.itpiNumber}</span>}
                        {chapter.itpiNumber && chapter.mobile && <span className="text-slate-300">•</span>}
                        {chapter.mobile && <span className="font-mono text-[#0f3d8c]">{chapter.mobile}</span>}
                      </div>
                    </td>

                    {/* Squad */}
                    <td className="py-3.5 px-4 text-center font-serif font-black text-slate-800 text-sm">
                      {chapter.squadSize}
                    </td>

                    {/* Sports */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {(chapter.selectedSports || []).map((sport) => (
                          <span key={sport} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {SPORTS_MAP[sport] || sport}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Stay */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        chapter.accommodation === 'yes'
                          ? 'bg-blue-50 text-[#0f3d8c] border border-blue-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {chapter.accommodation === 'yes' ? 'Hotel Stay' : 'Self'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedChapter(chapter)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.9 text-[#0f3d8c]" />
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
      {selectedChapter && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#0f3d8c] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    {selectedChapter.id}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    State Chapter Nomination
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
                  {selectedChapter.chapter}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Submitted on {selectedChapter.submissionDate}</p>
              </div>

              <button
                onClick={() => setSelectedChapter(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body: Exact Frontend Fields */}
            <div className="p-6 space-y-4 text-xs">
              {/* Manager & Contact */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Chapter Secretary / Manager</span>
                  <strong className="text-slate-900 text-sm font-bold block mt-0.5">{selectedChapter.managerName}</strong>
                  {selectedChapter.itpiNumber && (
                    <span className="text-slate-500 text-[11px] block mt-0.5 font-mono">{selectedChapter.itpiNumber}</span>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Contact Particulars</span>
                  {selectedChapter.mobile && (
                    <a href={`tel:${selectedChapter.mobile}`} className="font-bold text-slate-900 hover:underline flex items-center gap-1 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-[#0f3d8c]" />
                      <span>{selectedChapter.mobile}</span>
                    </a>
                  )}
                  {selectedChapter.email && (
                    <a href={`mailto:${selectedChapter.email}`} className="text-slate-600 hover:underline flex items-center gap-1 mt-1 truncate">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{selectedChapter.email}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Squad Size & Stay */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Expected Squad Size</span>
                  <strong className="text-slate-900 text-base font-serif font-black block mt-0.5">
                    {selectedChapter.squadSize} Members
                  </strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Accommodation in Lucknow</span>
                  <strong className="text-slate-900 text-xs font-bold block mt-1">
                    {selectedChapter.accommodation === 'yes' ? 'Hotel Accommodation Required (Twin Sharing)' : 'Self Arranged'}
                  </strong>
                </div>
              </div>

              {/* Nominated Disciplines */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-400 block text-[10px] font-bold uppercase mb-1.5">
                  Nominated Sports Disciplines ({selectedChapter.selectedSports?.length || 0})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedChapter.selectedSports || []).map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#0f3d8c] border border-blue-200 shadow-2xs">
                      {SPORTS_MAP[s] || s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  deleteRegistration(selectedChapter.id);
                  setSelectedChapter(null);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Nomination</span>
              </button>

              <button
                onClick={() => setSelectedChapter(null)}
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
