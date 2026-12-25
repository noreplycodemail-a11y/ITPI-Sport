import React, { useState, useEffect } from 'react';
import { Trophy, Plus, Pencil, Trash2 } from 'lucide-react';
import {
  fetchGames,
  createGame,
  updateGame,
  deleteGame,
} from '../api/game.api';
import { confirmAction, showSuccess, showError } from '../utils/sweetAlert';

export default function GamesPage() {
  const [games, setGames] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadGames = async () => {
      try {
        setLoading(true);
        const list = await fetchGames();
        setGames(list);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load games');
      } finally {
        setLoading(false);
      }
    };
    loadGames();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmed = name.trim();
    if (!trimmed) {
      setError('Game name is required');
      return;
    }

    try {
      setSaving(true);
      if (editId) {
        const updated = await updateGame(editId, { name: trimmed });
        setGames((prev) => prev.map((g) => (g._id === editId ? updated : g)));
        setEditId(null);
        showSuccess('Game Updated!', `${trimmed} has been updated.`);
      } else {
        const created = await createGame({ name: trimmed, isActive: true });
        setGames((prev) => [created, ...prev]);
        showSuccess('Game Added!', `${trimmed} is now live.`);
      }
      setName('');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save game';
      setError(msg);
      showError('Error', msg);
    } finally {
      setSaving(false);
    }
  };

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
      if (editId === id) {
        setEditId(null);
        setName('');
      }
      showSuccess('Deleted!', 'Game deleted successfully.');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete game';
      setError(msg);
      showError('Error', msg);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Trophy className="w-6 h-6 text-[#0f3d8c]" />
          <span>Manage Games</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Add and manage tournament sports for Team Leader registration.
        </p>
      </div>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter game name (e.g. Table Tennis, Cricket Men)"
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : editId ? 'Update Game' : 'Add Game'}</span>
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName('');
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider cursor-pointer transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Games Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-bold w-16">SR. NO.</th>
                <th className="py-3.5 px-4 font-bold">GAME NAME</th>
                <th className="py-3.5 px-4 font-bold text-center">STATUS</th>
                <th className="py-3.5 px-4 font-bold">ADDED ON</th>
                <th className="py-3.5 px-4 font-bold text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400 text-sm">
                    Loading games...
                  </td>
                </tr>
              ) : games.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400 text-sm">
                    No games added yet.
                  </td>
                </tr>
              ) : (
                games.map((game, idx) => (
                  <tr key={game._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-700">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-sm text-slate-900">{game.name}</td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(game)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          game.isActive
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {game.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {new Date(game.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditId(game._id);
                            setName(game.name);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0f3d8c] font-bold cursor-pointer transition"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(game._id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold cursor-pointer transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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
      </div>
    </div>
  );
}
