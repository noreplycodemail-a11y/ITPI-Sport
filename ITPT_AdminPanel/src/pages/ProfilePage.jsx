import React, { useState } from 'react';
import {
  UserCircle,
  Mail,
  ShieldCheck,
  Trophy,
  MapPin,
  KeyRound,
  Eye,
  EyeOff,
  Save,
  BadgeCheck,
  CalendarDays,
  Loader2,
} from 'lucide-react';
import { getUser, changePassword } from '../api/auth';
import { showSuccess } from '../utils/sweetAlert';
import FormLoader from '../components/common/FormLoader';
import { useBusyLock } from '../context/BusyContext';

export default function ProfilePage() {
  const user = getUser();
  const isTeamleader = user?.role === 'Teamleader';

  const initials =
    user?.avatar ||
    (user?.name
      ? user.name
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((n) => n[0])
          .join('')
          .toUpperCase()
      : 'US');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [visibleFields, setVisibleFields] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useBusyLock(saving);

  const toggleField = (field) => {
    setVisibleFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('All password fields are required.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      return;
    }

    try {
      setSaving(true);
      await changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setVisibleFields({ current: false, next: false, confirm: false });
      showSuccess('Password Updated!', 'Your password has been changed successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-sans w-full">
      {/* Page Header */}
      <div>
        <h1 className="font-serif text-xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <UserCircle className="w-5 h-5 sm:w-7 sm:h-7 text-[#0f3d8c]" />
          <span>My Profile</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5 sm:mt-1">
          View your account details and keep your password up to date.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Left: Profile Overview Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-[#061530] via-[#0f3d8c] to-[#8f1024] p-4 sm:p-6 text-white">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-base sm:text-xl font-black text-amber-300 shadow-lg shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-black truncate">
                  {user?.name || 'User'}
                </h2>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/15 border border-white/20 text-white">
                    {user?.role || 'Account'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 border border-emerald-300/30 text-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                <div className="p-2 rounded-lg bg-blue-50 text-[#0f3d8c] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <p className="font-semibold text-slate-800 break-all mt-0.5">
                    {user?.email || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Account Access
                  </p>
                  <p className="font-semibold text-slate-800 mt-0.5">
                    {isTeamleader
                      ? 'Team Leader • Team Roster Management'
                      : 'Organizing Secretariat • Full Admin Access'}
                  </p>
                </div>
              </div>

              {isTeamleader ? (
                <>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Regional Chapter
                      </p>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        {user?.region?.name || 'Not Assigned'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Assigned Sport
                      </p>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        {user?.game?.name || 'Not Assigned'}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                    <CalendarDays className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Tournament Edition
                    </p>
                    <p className="font-semibold text-slate-800 mt-0.5">
                      2nd ITPI National Sports Meet • Lucknow 2027
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Change Password Card */}
        <div className="lg:col-span-7 relative bg-white border border-slate-200/80 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col">
          <FormLoader show={saving} text="Updating Password..." />
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100">
            <div className="p-2.5 rounded-xl bg-blue-50 text-[#0f3d8c] shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Change Password</h2>
              <p className="text-xs text-slate-500">
                Keep your account secure with a strong password.
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Current Password *
              </label>
              <div className="relative">
                <input
                  type={visibleFields.current ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => toggleField('current')}
                  aria-label={visibleFields.current ? 'Hide current password' : 'Show current password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {visibleFields.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  New Password *
                </label>
                <div className="relative">
                  <input
                    type={visibleFields.next ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => toggleField('next')}
                    aria-label={visibleFields.next ? 'Hide new password' : 'Show new password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {visibleFields.next ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    type={visibleFields.confirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => toggleField('confirm')}
                    aria-label={visibleFields.confirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {visibleFields.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Password must be at least 6 characters long.
              </p>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition shrink-0"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{saving ? 'Updating...' : 'Update Password'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
