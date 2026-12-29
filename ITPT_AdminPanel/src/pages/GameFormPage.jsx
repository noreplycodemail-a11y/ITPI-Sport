import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { fetchGames, createGame, updateGame } from '../api/game.api';
import { showSuccess, showError } from '../utils/sweetAlert';
import FormLoader from '../components/common/FormLoader';
import { useBusyLock } from '../context/BusyContext';

export default function GameFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = Boolean(id);

  const [name, setName] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(isEdit && !location.state?.game);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useBusyLock(saving);

  useEffect(() => {
    if (!isEdit) return;

    const fillForm = (game) => {
      setName(game.name || '');
      setIsActive(game.isActive !== undefined ? Boolean(game.isActive) : true);
    };

    if (location.state?.game) {
      fillForm(location.state.game);
      return;
    }

    const loadGame = async () => {
      try {
        setLoading(true);
        const list = await fetchGames();
        const found = list.find((g) => g._id === id);
        if (!found) {
          setError('Game not found');
          return;
        }
        fillForm(found);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load game');
      } finally {
        setLoading(false);
      }
    };

    loadGame();
  }, [id, isEdit, location.state]);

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
      if (isEdit) {
        await updateGame(id, { name: trimmed, isActive });
        showSuccess('Game Updated!', `${trimmed} has been updated.`);
      } else {
        await createGame({ name: trimmed, isActive });
        showSuccess('Game Added!', `${trimmed} is now live.`);
      }
      navigate('/games');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save game';
      setError(msg);
      showError('Error', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans w-full max-w-2xl mx-auto py-2">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => navigate('/games')}
          disabled={saving}
          title="Back to Games"
          aria-label="Back to Games"
          className="mt-0.5 p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed text-[#0f3d8c] cursor-pointer transition shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight">
            {isEdit ? 'Edit Game' : 'Add New Game'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isEdit
              ? 'Update tournament sport details.'
              : 'Add a tournament sport for Team Leader registration.'}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-10 text-center text-sm text-slate-400">
          Loading game details...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="relative bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <FormLoader show={saving} text={isEdit ? 'Updating Game...' : 'Saving Game...'} />
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Game Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Table Tennis, Cricket (Men)"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-[#0f3d8c] rounded cursor-pointer"
            />
            <span>Active (Show in Registration Form)</span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/games')}
              disabled={saving}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Saving...' : isEdit ? 'Update Game' : 'Save Game'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
