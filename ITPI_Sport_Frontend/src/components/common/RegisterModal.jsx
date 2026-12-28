import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Eye,
  EyeOff,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Lock,
  Trophy,
  MapPin,
  ChevronDown,
  Loader2,
} from 'lucide-react';
import { fetchActiveGames } from '../../api/gameApi';
import { fetchActiveRegions } from '../../api/regionApi';
import { registerTeamLeader } from '../../api/userApi';
import FormLoader from './FormLoader';

const INITIAL_FORM = {
  tournament: '',
  name: '',
  email: '',
  password: '',
  region: '',
};

export default function RegisterModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [games, setGames] = useState([]);
  const [loadingGames, setLoadingGames] = useState(false);
  const [regions, setRegions] = useState([]);
  const [loadingRegions, setLoadingRegions] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const loadDropdownData = async () => {
      setLoadingGames(true);
      setLoadingRegions(true);
      const [gamesRes, regionsRes] = await Promise.allSettled([
        fetchActiveGames(),
        fetchActiveRegions(),
      ]);
      setGames(gamesRes.status === 'fulfilled' ? gamesRes.value : []);
      setRegions(regionsRes.status === 'fulfilled' ? regionsRes.value : []);
      setLoadingGames(false);
      setLoadingRegions(false);
    };
    loadDropdownData();

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown((prev) => {
          if (prev) return null;
          onClose();
          return null;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedGameName =
    games.find((g) => g._id === formData.tournament)?.name || '';
  const selectedRegionName =
    regions.find((r) => r._id === formData.region)?.name || '';

  const handleClose = () => {
    setError('');
    setSuccess(false);
    setOpenDropdown(null);
    setFormData(INITIAL_FORM);
    onClose();
  };

  const selectOption = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setOpenDropdown(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      setError('Please enter a valid full name (min 3 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!formData.tournament) {
      setError('Please select a tournament game.');
      return;
    }
    if (!formData.region) {
      setError('Please select a region / chapter.');
      return;
    }

    try {
      setIsSubmitting(true);
      await registerTeamLeader({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: 'Teamleader',
        game: formData.tournament,
        region: formData.region,
      });
      setSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-6"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
        onClick={(e) => {
          e.stopPropagation();
          setOpenDropdown(null);
        }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#081A3A] via-[#0F3D8C] to-[#7F1D1D] px-4 py-4 sm:px-8 sm:py-6 flex items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="min-w-0">
                {/* <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-red-200 truncate max-w-full">
                  ITPI Sports Meet 2027 • 10 Games Portal
                </span> */}
              <h2 className="text-base sm:text-2xl font-black tracking-tight leading-tight">
                Team Leader Registration
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close registration modal"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {success ? (
          <div className="p-6 sm:p-12 text-center space-y-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Registration Successful!
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                <strong>{formData.name}</strong> has been registered as Team Leader for{' '}
                <strong>{selectedGameName}</strong> representing{' '}
                <strong>{selectedRegionName}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#0F3D8C] hover:bg-[#081A3A] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition shadow-md"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="relative p-4 sm:p-8 space-y-4 sm:space-y-6">
            <FormLoader show={isSubmitting} text="Registering Team Leader..." />
            {error && (
              <div
                role="alert"
                className="p-3 sm:p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm font-semibold flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. TPr. Rahul Sharma"
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0F3D8C] focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E-mail"
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0F3D8C] focus:outline-none transition"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 sm:py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0F3D8C] focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 mb-1.5">
                  Tournament / Game *
                </label>
                <div className="relative" onClick={(e) => e.stopPropagation()}>
                  <Trophy className="w-4 h-4 text-[#DC2626] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === 'tournament' ? null : 'tournament'
                      )
                    }
                    className={`w-full pl-10 pr-9 py-2.5 sm:py-3 rounded-xl bg-slate-50 border text-sm text-left flex items-center cursor-pointer transition ${
                      openDropdown === 'tournament'
                        ? 'bg-white border-[#0F3D8C]'
                        : 'border-slate-300'
                    }`}
                  >
                    <span
                      className={`truncate block ${
                        selectedGameName
                          ? 'text-slate-900 font-semibold'
                          : 'text-slate-500 font-medium'
                      }`}
                    >
                      {selectedGameName ||
                        (loadingGames ? 'Loading games...' : '-- Choose Game --')}
                    </span>
                  </button>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200 ${
                      openDropdown === 'tournament' ? 'rotate-180 text-[#0F3D8C]' : ''
                    }`}
                  />
                  {openDropdown === 'tournament' && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl bg-white border border-slate-200 shadow-xl max-h-44 overflow-y-auto py-1">
                      {loadingGames ? (
                        <div className="px-3.5 py-2 text-xs text-slate-500">
                          Loading games...
                        </div>
                      ) : games.length === 0 ? (
                        <div className="px-3.5 py-2 text-xs text-slate-500">
                          No active games found
                        </div>
                      ) : (
                        games.map((game) => {
                          const isSelected = formData.tournament === game._id;
                          return (
                            <button
                              key={game._id}
                              type="button"
                              onClick={() => selectOption('tournament', game._id)}
                              className={`w-full px-3.5 py-2 text-left text-sm transition cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0F3D8C] text-white font-bold'
                                  : 'text-slate-800 hover:bg-blue-50 font-medium'
                              }`}
                            >
                              {game.name}
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 mb-1.5">
                Region / Chapter *
              </label>
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <MapPin className="w-4 h-4 text-[#0F3D8C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'region' ? null : 'region'))
                  }
                  className={`w-full pl-10 pr-9 py-2.5 sm:py-3 rounded-xl bg-slate-50 border text-sm text-left flex items-center cursor-pointer transition ${
                    openDropdown === 'region'
                      ? 'bg-white border-[#0F3D8C]'
                      : 'border-slate-300'
                  }`}
                >
                  <span
                    className={`truncate block ${
                      selectedRegionName
                        ? 'text-slate-900 font-semibold'
                        : 'text-slate-500 font-medium'
                    }`}
                  >
                    {selectedRegionName ||
                      (loadingRegions ? 'Loading regions...' : '-- Choose Region / Chapter --')}
                  </span>
                </button>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200 ${
                    openDropdown === 'region' ? 'rotate-180 text-[#0F3D8C]' : ''
                  }`}
                />
                {openDropdown === 'region' && (
                  <div className="absolute left-0 right-0 bottom-full mb-1.5 z-30 rounded-xl bg-white border border-slate-200 shadow-xl max-h-48 sm:max-h-56 overflow-y-auto py-1">
                    {loadingRegions ? (
                      <div className="px-3.5 py-2 text-xs text-slate-500">
                        Loading regions...
                      </div>
                    ) : regions.length === 0 ? (
                      <div className="px-3.5 py-2 text-xs text-slate-500">
                        No active regions found
                      </div>
                    ) : (
                      regions.map((r) => {
                        const isSelected = formData.region === r._id;
                        return (
                          <button
                            key={r._id}
                            type="button"
                            onClick={() => selectOption('region', r._id)}
                            className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm whitespace-normal leading-snug transition cursor-pointer ${
                              isSelected
                                ? 'bg-[#0F3D8C] text-white font-bold'
                                : 'text-slate-800 hover:bg-blue-50 font-medium'
                            }`}
                          >
                            {r.name}
                          </button>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3.5 sm:pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-50 text-xs font-bold uppercase tracking-wider cursor-pointer transition whitespace-nowrap text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#B70D2B] hover:from-red-600 hover:to-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg shadow-red-950/20 cursor-pointer transition hover:-translate-y-0.5 whitespace-nowrap text-center"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isSubmitting ? 'Registering...' : 'Register Team Leader'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
