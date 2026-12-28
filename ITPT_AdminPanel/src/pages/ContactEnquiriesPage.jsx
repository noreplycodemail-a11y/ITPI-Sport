import React, { useState, useEffect } from 'react';
import {
  MessageSquare, Search, Download, Trash2, Eye,
  Phone, Mail, Filter, ChevronDown, X, Loader2
} from 'lucide-react';
import { confirmAction, showSuccess, showError } from '../utils/sweetAlert';
import { fetchContacts, removeContact } from '../api/contact.api';
import useDebounce from '../hooks/useDebounce';
import usePagination from '../hooks/usePagination';
import TablePagination from '../components/common/TablePagination';

const formatDate = (value) => {
  if (!value) return 'N/A';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const FRONTEND_TOPICS = [
  'All Categories',
  'General Inquiry',
  'Registration Help',
  'Sports Rules & Discipline Regulations',
  'Accommodation & Hotel Bookings',
  'Airport / Station Transit Assistance',
  'Sponsorship & Exhibition Stalls',
];

const normalizeTopic = (topic) => {
  if (!topic) return 'General Inquiry';
  if (topic.includes('Rule') || topic.includes('Eligib')) return 'Sports Rules & Discipline Regulations';
  if (topic.includes('Accommod') || topic.includes('Hotel')) return 'Accommodation & Hotel Bookings';
  if (topic.includes('Transit') || topic.includes('Airport') || topic.includes('Travel')) return 'Airport / Station Transit Assistance';
  if (topic.includes('Sponsor') || topic.includes('Partner')) return 'Sponsorship & Exhibition Stalls';
  if (topic.includes('Regist')) return 'Registration Help';
  return topic;
};

export default function ContactEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const debouncedSearch = useDebounce(searchQuery, 400);
  const {
    page,
    pageSize,
    totalItems,
    startIndex,
    paginatedItems: paginatedEnquiries,
    setPage,
    setPageSize,
  } = usePagination(enquiries, [selectedTopic, debouncedSearch]);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        setLoading(true);
        const params = {};
        if (selectedTopic !== 'All Categories') params.topic = selectedTopic;
        if (debouncedSearch.trim()) params.search = debouncedSearch.trim();

        const list = await fetchContacts(params);
        setEnquiries(list);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load enquiries');
      } finally {
        setLoading(false);
      }
    };
    loadContacts();
  }, [selectedTopic, debouncedSearch]);

  const deleteEnquiry = async (id) => {
    const confirmed = await confirmAction({
      title: 'Delete Enquiry?',
      text: 'This contact enquiry will be removed.',
    });
    if (!confirmed) return false;

    try {
      await removeContact(id);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
      showSuccess('Deleted!', 'Enquiry removed.');
      return true;
    } catch (err) {
      showError('Error', err.response?.data?.message || 'Failed to delete enquiry');
      return false;
    }
  };

  const totalInquiries = enquiries.length;
  const phoneContacts = enquiries.filter((e) => e.number).length;

  // CSV export
  const handleExportCSV = () => {
    const headers = [
      'Sr. No.', 'Full Name', 'Email Address', 'WhatsApp / Mobile No.',
      'Subject / Inquiry Category', 'Your Message', 'Submission Date'
    ];
    const rows = enquiries.map((e, idx) => [
      idx + 1,
      `"${e.name}"`,
      e.email,
      e.number || 'N/A',
      `"${normalizeTopic(e.queryTopic)}"`,
      `"${(e.message || '').replace(/"/g, '""')}"`,
      formatDate(e.createdAt),
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `ITPI_Contact_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
        <div>
          <h1 className="font-serif text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3d8c]" />
            <span>Contact &amp; Assistance Inquiries</span>
          </h1>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Official Secretariat Helpdesk tickets received via the public Contact &amp; Assistance Desk.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs w-fit"
        >
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f3d8c]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
        <StatCard
          label="TOTAL INQUIRIES"
          value={totalInquiries}
          loading={loading}
          color="blue"
          icon={<MessageSquare className="w-5 h-5" />}
        />
        
        <StatCard
          label="PHONE CONTACTS"
          value={phoneContacts}
          loading={loading}
          color="emerald"
          icon={<Phone className="w-5 h-5" />}
        />
        <StatCard
          label="INQUIRY SUBJECTS"
          value="6"
          color="indigo"
          icon={<Filter className="w-5 h-5" />}
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200/80 rounded-lg p-3.5 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-bold text-slate-800">Inquiry Submissions</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 inline-flex items-center gap-1.5">
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0f3d8c]" />
                  <span>Loading tickets...</span>
                </>
              ) : (
                `Showing ${enquiries.length} tickets`
              )}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative w-full sm:min-w-[270px]">
              <div className="absolute left-3 top-2.5 flex items-center gap-1 text-[#0f3d8c] pointer-events-none">
                <Filter className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Category:</span>
              </div>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full pl-24 pr-8 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-[#0f3d8c] transition cursor-pointer appearance-none truncate shadow-2xs"
              >
                {FRONTEND_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
              <div className="absolute right-2.5 top-2.5 pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            <div className="relative w-full sm:min-w-[230px]">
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

        {selectedTopic !== 'All Categories' && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-400 text-[11px] font-semibold">Active Category Filter:</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0f3d8c] font-bold text-xs">
              <span>{selectedTopic}</span>
              <button
                onClick={() => setSelectedTopic('All Categories')}
                className="hover:bg-blue-200/60 rounded-full p-0.5 cursor-pointer transition-colors"
              >
                <X className="w-3 h-3 text-[#0f3d8c]" />
              </button>
            </span>
            <span className="text-slate-400 text-[11px]">({enquiries.length} matching)</span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-slate-200/80 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] sm:text-xs">
            <thead>
              <tr className="bg-[#0c2251] border-b border-blue-950 text-white uppercase tracking-wider text-[10px] sm:text-[11px]">
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">SR. NO.</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">DATE</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">APPLICANT PARTICULARS</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">INQUIRY TOPIC</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">MESSAGE PREVIEW</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold text-right whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    No contact inquiries found matching the filters.
                  </td>
                </tr>
              ) : (
                paginatedEnquiries.map((item, idx) => (
                  <tr key={item._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-slate-700 whitespace-nowrap">
                      {startIndex + idx + 1}
                    </td>

                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-medium text-slate-600 whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </td>

                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 whitespace-nowrap">
                      <div className="font-bold text-xs sm:text-sm text-slate-900">{item.name}</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <span className="text-[#0f3d8c]">{item.email}</span>
                        {item.number && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="font-mono text-slate-600">{item.number}</span>
                          </>
                        )}
                      </div>
                    </td>

                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-[#0f3d8c] border border-blue-200">
                        {normalizeTopic(item.queryTopic)}
                      </span>
                    </td>

                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 max-w-[180px] sm:max-w-sm">
                      <p className="text-slate-600 truncate text-[11px] sm:text-xs">
                        {item.message || <span className="italic text-slate-400">No message provided</span>}
                      </p>
                    </td>

                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => setSelectedEnquiry(item)}
                        className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0f3d8c]" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {!loading && (
          <TablePagination
            page={page}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            itemLabel="enquiries"
          />
        )}
      </div>

      {/* Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-lg w-full max-w-xl overflow-hidden shadow-2xl relative">
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0f3d8c] border border-blue-200">
                    Direct Inquiry Form
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-slate-900 mt-2">
                  {selectedEnquiry.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Submitted on {formatDate(selectedEnquiry.createdAt)}</p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <InfoBox label="Full Name">
                  <strong className="text-slate-900 text-sm font-bold">{selectedEnquiry.name}</strong>
                </InfoBox>
                <InfoBox label="Email Address">
                  <a href={`mailto:${selectedEnquiry.email}`} className="font-bold text-[#0f3d8c] hover:underline flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{selectedEnquiry.email}</span>
                  </a>
                </InfoBox>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InfoBox label="WhatsApp / Mobile No.">
                  {selectedEnquiry.number ? (
                    <a href={`tel:${selectedEnquiry.number}`} className="font-bold text-slate-900 hover:underline flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{selectedEnquiry.number}</span>
                    </a>
                  ) : (
                    <span className="font-medium text-slate-400 italic">Not provided</span>
                  )}
                </InfoBox>
                <InfoBox label="Subject / Inquiry Category" className="bg-blue-50/70 border-blue-200">
                  <strong className="font-bold text-xs text-[#0f3d8c]">
                    {normalizeTopic(selectedEnquiry.queryTopic)}
                  </strong>
                </InfoBox>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">
                  Your Message
                </label>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed whitespace-pre-wrap text-sm font-medium min-h-[90px]">
                  {selectedEnquiry.message || <span className="italic text-slate-400">No message text was provided by applicant.</span>}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={async () => {
                  const deleted = await deleteEnquiry(selectedEnquiry._id);
                  if (deleted) setSelectedEnquiry(null);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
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

// Reusable helpers
function StatCard({ label, value, loading = false, sub, color, icon }) {
  const colorMap = {
    blue: { border: 'border-l-[#0f3d8c]', bg: 'bg-blue-50', text: 'text-[#0f3d8c]', subText: 'text-slate-400' },
    indigo: { border: 'border-l-indigo-600', bg: 'bg-indigo-50', text: 'text-indigo-600', subText: 'text-indigo-700' },
    emerald: { border: 'border-l-emerald-600', bg: 'bg-emerald-50', text: 'text-emerald-700', subText: 'text-emerald-700' },
  };
  const c = colorMap[color];
  return (
    <div className={`p-3 sm:p-4 rounded-lg bg-white border border-slate-200/80 shadow-xs border-l-4 ${c.border} flex items-center justify-between gap-2`}>
      <div className="min-w-0">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block truncate">{label}</span>
        <div className="h-7 sm:h-8 flex items-center mt-0.5">
          {loading ? (
            <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0f3d8c] animate-spin" />
          ) : (
            <p className="text-xl sm:text-2xl font-serif font-black text-slate-900">{value}</p>
          )}
        </div>
        {sub && <span className={`text-[10px] sm:text-[11px] font-medium ${c.subText}`}>{sub}</span>}
      </div>
      <div className={`p-2 sm:p-2.5 rounded-xl shrink-0 ${c.bg} ${c.text}`}>{icon}</div>
    </div>
  );
}

function InfoBox({ label, children, className = '' }) {
  return (
    <div className={`p-3 rounded-xl bg-slate-50 border border-slate-100 ${className}`}>
      <span className="text-slate-400 block text-[10px] font-bold uppercase">{label}</span>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}