import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plus, Pencil, Trash2, Search, Filter } from 'lucide-react';
import {
  fetchRegions,
  updateRegion,
  deleteRegion,
} from '../api/region.api';
import { confirmAction, showSuccess, showError } from '../utils/sweetAlert';
import useDebounce from '../hooks/useDebounce';
import usePagination from '../hooks/usePagination';
import TablePagination from '../components/common/TablePagination';

const formatDate = (region) => {
  const date = region.createdAt
    ? new Date(region.createdAt)
    : region._id?.length === 24
    ? new Date(parseInt(region._id.slice(0, 8), 16) * 1000)
    : null;

  if (!date || Number.isNaN(date.getTime())) return 'N/A';

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function RegionsPage() {
  const navigate = useNavigate();
  const [regions, setRegions] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debouncedSearch = useDebounce(search, 400);
  const {
    page,
    pageSize,
    totalItems,
    startIndex,
    paginatedItems: paginatedRegions,
    setPage,
    setPageSize,
  } = usePagination(regions, [debouncedSearch, statusFilter]);

  useEffect(() => {
    const loadRegions = async () => {
      try {
        setLoading(true);
        const params = {};
        if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
        if (statusFilter === 'active') params.active = 'true';
        if (statusFilter === 'inactive') params.active = 'false';

        const list = await fetchRegions(params);
        setRegions(list);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load regions');
      } finally {
        setLoading(false);
      }
    };
    loadRegions();
  }, [debouncedSearch, statusFilter]);

  const handleToggleStatus = async (region) => {
    setError('');
    try {
      const updated = await updateRegion(region._id, { isActive: !region.isActive });
      setRegions((prev) => prev.map((r) => (r._id === region._id ? updated : r)));
      showSuccess(
        'Status Updated',
        `${updated.name} is now ${updated.isActive ? 'Active' : 'Inactive'}.`
      );
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update status';
      setError(msg);
      showError('Error', msg);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = await confirmAction({
      title: 'Delete this region?',
      text: 'This region will be permanently removed.',
    });
    if (!confirmed) return;

    setError('');
    try {
      await deleteRegion(id);
      setRegions((prev) => prev.filter((r) => r._id !== id));
      showSuccess('Deleted!', 'Region deleted successfully.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete region';
      setError(msg);
      showError('Error', msg);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="font-serif text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3d8c]" />
            <span>Manage Regions</span>
          </h1>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Add and manage ITPI Regional Chapters for Team Leader registration.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/regions/add')}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Add Region</span>
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col sm:flex-row gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search region name or code..."
            className="w-full pl-9 pr-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
          />
        </div>

        <div className="relative sm:w-48">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0f3d8c] pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-8 sm:pl-9 pr-3 py-2 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0f3d8c] focus:outline-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Regions Table */}
      <div className="bg-white border border-slate-200/80 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] sm:text-xs">
            <thead>
              <tr className="bg-[#0c2251] border-b border-blue-950 text-white uppercase tracking-wider text-[10px] sm:text-[11px]">
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">SR. NO.</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">REGION / CHAPTER NAME</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">CODE</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold text-center whitespace-nowrap">STATUS</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">ADDED ON</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold text-right whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    Loading regions...
                  </td>
                </tr>
              ) : regions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    No regions added yet.
                  </td>
                </tr>
              ) : (
                paginatedRegions.map((region, idx) => (
                  <tr key={region._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-slate-700 whitespace-nowrap">{startIndex + idx + 1}</td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="font-bold text-xs sm:text-sm text-slate-900">{region.name}</span>
                        {region.isHost && (
                          <span className="px-1.5 py-0.5 sm:px-2 rounded-full text-[9px] sm:text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            Host
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-mono text-[11px] sm:text-xs text-slate-600 whitespace-nowrap">{region.code || '-'}</td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(region)}
                        className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          region.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {region.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-slate-600 whitespace-nowrap">
                      {formatDate(region)}
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 sm:gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/regions/edit/${region._id}`, { state: { region } })
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0f3d8c] font-bold cursor-pointer transition"
                        >
                          <Pencil className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(region._id)}
                          className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold cursor-pointer transition"
                        >
                          <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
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
            itemLabel="regions"
          />
        )}
      </div>
    </div>
  );
}
