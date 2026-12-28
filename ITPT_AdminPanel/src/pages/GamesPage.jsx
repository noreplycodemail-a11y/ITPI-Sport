import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Plus, Pencil, Trash2, Search, Filter } from 'lucide-react';
import {
  fetchGames,
  updateGame,
  deleteGame,
} from '../api/game.api';
import { confirmAction, showSuccess, showError } from '../utils/sweetAlert';
import useDebounce from '../hooks/useDebounce';
import usePagination from '../hooks/usePagination';
import TablePagination from '../components/common/TablePagination';

export default function GamesPage() {
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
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
    paginatedItems: paginatedGames,
    setPage,
    setPageSize,
  } = usePagination(games, [debouncedSearch, statusFilter]);

  useEffect(() => {
    const loadGames = async () => {
      try {
        setLoading(true);
        const params = {};
        if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
        if (statusFilter === 'active') params.active = 'true';
        if (statusFilter === 'inactive') params.active = 'false';

        const list = await fetchGames(params);
        setGames(list);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load games');
      } finally {
        setLoading(false);
      }
    };
    loadGames();
  }, [debouncedSearch, statusFilter]);

  const handleToggleStatus = async (game) => {
    setError('');
    try {
      const updated = await updateGame(game._id, { isActive: !game.isActive });
      setGames((prev) => prev.map((g) => (g._id === game._id ? updated : g)));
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
      title: 'Delete this game?',
      text: 'This game will be permanently removed.',
    });
    if (!confirmed) return;

    setError('');
    try {
      await deleteGame(id);
      setGames((prev) => prev.filter((g) => g._id !== id));
      showSuccess('Deleted!', 'Game deleted successfully.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete game';
      setError(msg);
      showError('Error', msg);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div>
          <h1 className="font-serif text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f3d8c]" />
            <span>Manage Games</span>
          </h1>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Add and manage tournament sports for Team Leader registration.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/games/add')}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Add Game</span>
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
            placeholder="Search game name..."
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

      {/* Games Table */}
      <div className="bg-white border border-slate-200/80 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] sm:text-xs">
            <thead>
              <tr className="bg-[#0c2251] border-b border-blue-950 text-white uppercase tracking-wider text-[10px] sm:text-[11px]">
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">SR. NO.</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">GAME NAME</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold text-center whitespace-nowrap">STATUS</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold whitespace-nowrap">ADDED ON</th>
                <th className="py-2.5 px-2 sm:py-3.5 sm:px-4 font-bold text-right whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    Loading games...
                  </td>
                </tr>
              ) : games.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                    No games added yet.
                  </td>
                </tr>
              ) : (
                paginatedGames.map((game, idx) => (
                  <tr key={game._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-slate-700 whitespace-nowrap">{startIndex + idx + 1}</td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 font-bold text-xs sm:text-sm text-slate-900 whitespace-nowrap">{game.name}</td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(game)}
                        className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          game.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {game.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-slate-600 whitespace-nowrap">
                      {new Date(game.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-2 px-2 sm:py-3.5 sm:px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 sm:gap-1.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/games/edit/${game._id}`, { state: { game } })}
                          className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0f3d8c] font-bold cursor-pointer transition"
                        >
                          <Pencil className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(game._id)}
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
            itemLabel="games"
          />
        )}
      </div>
    </div>
  );
}
