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
} from 'lucide-react';
import { getUser, changePassword } from '../api/auth';
import { showSuccess } from '../utils/sweetAlert';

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
  const [showPass, setShowPass] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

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
      setShowPass(false);
      showSuccess('Password Updated!', 'Your password has been changed successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 font-sans w-full max-w-5xl mx-auto py-2">
      <div>
        <h1 className="font-serif text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <UserCircle className="w-6 h-6 text-[#0f3d8c]" />
          <span>My Profile</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          View your account details and update your password.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Profile Overview Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-[#081A3A] via-[#0f3d8c] to-[#8f1024] p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-xl font-black text-amber-300 shadow-lg shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-bold truncate">
                  {user?.name || 'User'}
                </h2>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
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

          <div className="p-5 space-y-3.5 text-sm">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <Mail className="w-4 h-4 text-[#0f3d8c] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Email Address
                </p>
                <p className="font-semibold text-slate-800 break-all">
                  {user?.email || 'N/A'}
                </p>
              </div>
            </div>

            {isTeamleader && (
              <>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <MapPin className="w-4 h-4 text-[#0f3d8c] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Regional Chapter
                    </p>
                    <p className="font-semibold text-slate-800">
                      {user?.region?.name || 'Not Assigned'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <Trophy className="w-4 h-4 text-[#0f3d8c] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Assigned Sport
                    </p>
                    <p className="font-semibold text-slate-800">
                      {user?.game?.name || 'Not Assigned'}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Change Password Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
            <div className="p-2 rounded-xl bg-blue-50 text-[#0f3d8c]">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Change Password</h2>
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Current Password *
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  New Password *
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-[#0f3d8c] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0f3d8c] hover:bg-[#081A3A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Updating...' : 'Update Password'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
