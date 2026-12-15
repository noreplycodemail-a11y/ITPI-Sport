import React, { useState } from 'react';
import { 
  MessageSquare, Search, Download, Trash2, Eye, Phone, Mail, Filter, ChevronDown, X
} from 'lucide-react';
import { useRegistrations } from '../context/RegistrationsContext';

export default function ContactEnquiriesPage() {
  const { 
    enquiries, 
    stats, 
    deleteEnquiry 
  } = useRegistrations();

  const [selectedTopic, setSelectedTopic] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // Exact 6 categories from Direct Secretariat Inquiry Form
  const FRONTEND_TOPICS = [
    'All Categories',
    'General Inquiry',
    'Registration Help',
    'Sports Rules & Discipline Regulations',
    'Accommodation & Hotel Bookings',
    'Airport / Station Transit Assistance',
    'Sponsorship & Exhibition Stalls'
  ];

  // Topic normalizer to handle any legacy string variants smoothly
  const normalizeTopic = (topic) => {
    if (!topic) return 'General Inquiry';
    if (topic.includes('Rule') || topic.includes('Eligib')) return 'Sports Rules & Discipline Regulations';
    if (topic.includes('Accommod') || topic.includes('Hotel')) return 'Accommodation & Hotel Bookings';
    if (topic.includes('Transit') || topic.includes('Airport') || topic.includes('Travel')) return 'Airport / Station Transit Assistance';
    if (topic.includes('Sponsor') || topic.includes('Partner')) return 'Sponsorship & Exhibition Stalls';
    if (topic.includes('Regist')) return 'Registration Help';
    return topic;
  };

  // Filter inquiries purely by Category DDL and Search Query (No Status)
  const filteredEnquiries = (enquiries || []).filter((item) => {
    const normTopic = normalizeTopic(item.queryTopic);
    if (selectedTopic !== 'all' && selectedTopic !== 'All Categories' && selectedTopic !== 'All Topics' && normTopic !== selectedTopic) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const name = (item.fullName || '').toLowerCase();
      const email = (item.email || '').toLowerCase();
      const phone = (item.phone || '').toLowerCase();
      const ticket = (item.ticketNo || item.id || '').toLowerCase();
      const topic = (item.queryTopic || '').toLowerCase();
      const msg = (item.message || '').toLowerCase();
      return name.includes(q) || email.includes(q) || phone.includes(q) || ticket.includes(q) || topic.includes(q) || msg.includes(q);
    }
    return true;
  });

  // Export to CSV matching exact frontend contact form schema
  const handleExportCSV = () => {
    const headers = [
      'Reference Ticket No',
      'Full Name',
      'Email Address',
      'WhatsApp / Mobile No.',
      'Subject / Inquiry Category',
      'Your Message',
      'Submission Date'
    ];

    const rows = filteredEnquiries.map(e => [
      e.ticketNo || e.id,
      `"${e.fullName}"`,
      e.email,
      e.phone || 'N/A',
      `"${normalizeTopic(e.queryTopic)}"`,
      `"${(e.message || '').replace(/"/g, '""')}"`,
      e.date
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ITPI_Contact_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Page Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-100/70 border border-red-200 text-[#b70d2b] text-[10px] font-bold uppercase tracking-wider mb-1.5">
            <span>Direct Secretariat Inquiry Form Submissions</span>
          </div>

          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#0f3d8c]" />
            <span>Contact &amp; Assistance Inquiries</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Official Secretariat Helpdesk tickets received via the public Contact &amp; Assistance Desk.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold transition-all cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-[#0f3d8c]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Bar - Clean Form Metrics (No Status) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Total Inquiries */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-[#0f3d8c] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">TOTAL INQUIRIES</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">{stats.totalEnquiries || 0}</p>
            <span className="text-[11px] text-slate-400 font-medium">Assigned Reference Tickets</span>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-[#0f3d8c]">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: Helpdesk Categories */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-indigo-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">INQUIRY SUBJECTS</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">6</p>
            <span className="text-[11px] text-indigo-700 font-medium">Standard Secretariat Topics</span>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <Filter className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Contact Phone Provided */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs border-l-4 border-l-emerald-600 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">PHONE CONTACTS</span>
            <p className="text-2xl font-serif font-black text-slate-900 mt-0.5">
              {(enquiries || []).filter(e => e.phone).length}
            </p>
            <span className="text-[11px] text-emerald-700 font-medium">WhatsApp / Mobile Available</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
            <Phone className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Bar with Category DDL Dropdown and Search (No Status Tabs) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          
          {/* Left: Summary Indicator */}
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-bold text-slate-800">Inquiry Submissions</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">Showing {filteredEnquiries.length} of {enquiries?.length || 0} tickets</span>
          </div>

          {/* Right Controls: Category Dropdown List (DDL) + Search Input */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            
            {/* Subject / Inquiry Category Dropdown List (DDL) */}
            <div className="relative min-w-[270px]">
              <div className="absolute left-3 top-2.5 flex items-center gap-1 text-[#0f3d8c] pointer-events-none">
                <Filter className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Category:</span>
              </div>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full pl-24 pr-8 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-[#0f3d8c] transition cursor-pointer appearance-none truncate shadow-2xs"
                title="Filter by Subject / Inquiry Category"
              >
                {FRONTEND_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
              <div className="absolute right-2.5 top-2.5 pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[230px]">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ticket, name, email..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#0f3d8c]"
              />
            </div>
          </div>
        </div>

        {/* Active Filter Indicator Pill (shows if a specific category is selected) */}
        {selectedTopic !== 'All Categories' && selectedTopic !== 'all' && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-400 text-[11px] font-semibold">Active Category Filter:</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0f3d8c] font-bold text-xs">
              <span>{selectedTopic}</span>
              <button 
                onClick={() => setSelectedTopic('All Categories')}
                title="Clear category filter"
                className="hover:bg-blue-200/60 rounded-full p-0.5 cursor-pointer transition-colors"
              >
                <X className="w-3 h-3 text-[#0f3d8c]" />
              </button>
            </span>
            <span className="text-slate-400 text-[11px]">
              ({filteredEnquiries.length} matching)
            </span>
          </div>
        )}
      </div>

      {/* Inquiries Data Table - Pure Form Fields (No Status Column) */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-bold">TICKET NO &amp; DATE</th>
                <th className="py-3.5 px-4 font-bold">APPLICANT PARTICULARS</th>
                <th className="py-3.5 px-4 font-bold">INQUIRY TOPIC</th>
                <th className="py-3.5 px-4 font-bold">MESSAGE PREVIEW</th>
                <th className="py-3.5 px-4 font-bold text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400 text-sm">
                    No contact inquiries found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((item) => {
                  const topicDisplay = normalizeTopic(item.queryTopic);
                  return (
                    <tr key={item.ticketNo || item.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Ticket No & Date */}
                      <td className="py-3.5 px-4 font-mono font-bold text-[#0f3d8c]">
                        {item.ticketNo || item.id}
                        <span className="block text-[10px] text-slate-400 font-sans font-normal mt-0.5">{item.date}</span>
                      </td>

                      {/* Applicant Particulars */}
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        <div className="font-bold text-sm text-slate-900">{item.fullName}</div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <span className="text-[#0f3d8c]">{item.email}</span>
                          {item.phone && (
                            <>
                              <span className="text-slate-300">•</span>
                              <span className="font-mono text-slate-600">{item.phone}</span>
                            </>
                          )}
                        </div>
                      </td>

                      {/* Inquiry Topic Badge */}
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-[#0f3d8c] border border-blue-200">
                          {topicDisplay}
                        </span>
                      </td>

                      {/* Message Preview */}
                      <td className="py-3.5 px-4 max-w-sm">
                        <p className="text-slate-600 truncate text-xs">
                          {item.message || <span className="italic text-slate-400">No message provided</span>}
                        </p>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => setSelectedEnquiry(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0f3d8c]" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal - Pure Form Fields (No Status Action) */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#0f3d8c] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    Ticket: {selectedEnquiry.ticketNo || selectedEnquiry.id}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    Direct Inquiry Form
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
                  {selectedEnquiry.fullName}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Submitted on {selectedEnquiry.date}</p>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body: Exact Form Fields from Direct Inquiry Form */}
            <div className="p-6 space-y-4 text-xs">
              
              {/* Full Name & Email */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Full Name</span>
                  <strong className="text-slate-900 text-sm font-bold block mt-0.5">{selectedEnquiry.fullName}</strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Email Address</span>
                  <a href={`mailto:${selectedEnquiry.email}`} className="font-bold text-[#0f3d8c] hover:underline flex items-center gap-1 mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{selectedEnquiry.email}</span>
                  </a>
                </div>
              </div>

              {/* Phone & Category */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">WhatsApp / Mobile No.</span>
                  {selectedEnquiry.phone ? (
                    <a href={`tel:${selectedEnquiry.phone}`} className="font-bold text-slate-900 hover:underline flex items-center gap-1 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{selectedEnquiry.phone}</span>
                    </a>
                  ) : (
                    <span className="font-medium text-slate-400 italic">Not provided</span>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200">
                  <span className="text-blue-900/60 block text-[10px] font-bold uppercase">Subject / Inquiry Category</span>
                  <strong className="font-bold text-xs text-[#0f3d8c] mt-0.5 block">{normalizeTopic(selectedEnquiry.queryTopic)}</strong>
                </div>
              </div>

              {/* Your Message */}
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">
                  Your Message
                </label>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed whitespace-pre-wrap text-sm font-medium min-h-[90px]">
                  {selectedEnquiry.message || <span className="italic text-slate-400">No message text was provided by applicant.</span>}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  deleteEnquiry(selectedEnquiry.id || selectedEnquiry.ticketNo);
                  setSelectedEnquiry(null);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete </span>
              </button>

              <button
                onClick={() => setSelectedEnquiry(null)}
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
