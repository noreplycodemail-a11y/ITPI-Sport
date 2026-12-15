import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Trophy } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import logoImg from '../assets/images/logo.png';
import mascotImg from '../assets/images/poster_mascot.webp';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login(email, password, rememberMe);
      setLoading(false);
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.message);
      }
    } catch (err) {
      setLoading(false);
      setError('An unexpected error occurred. Please try again.');
    }
  };

  const handleFillDemo = () => {
    setEmail('admin.sports27@itpi.org.in');
    setPassword('sports2027lucknow');
    setError('');
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#f8fafc] font-sans">
      {/* LEFT HALF: Royal Navy Blue + Crimson Red Dual Gradient Hero */}
      <div className="relative w-full lg:w-1/2 min-h-[440px] lg:min-h-screen bg-gradient-to-br from-[#061530] via-[#0b2559] to-[#120826] p-8 sm:p-12 lg:p-16 flex flex-col justify-between overflow-hidden text-white shadow-2xl z-10">
        
        {/* Dual Color Ambient Glows: Royal Blue top-left & Crimson Red bottom-right */}
        <div className="absolute -top-20 -left-20 w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[480px] h-[480px] bg-[#dc2626]/25 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle geometric sports tracks & circles */}
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-blue-400/10 pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-80 h-80 rounded-full border border-red-400/10 pointer-events-none" />
        <div className="absolute -left-32 -bottom-32 w-[520px] h-[520px] rounded-full border border-white/5 pointer-events-none" />

        {/* Top Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white p-2 shadow-2xl shadow-black/40 flex items-center justify-center shrink-0 border border-white/20">
              <img src={logoImg} alt="ITPI Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-2xl font-black tracking-wider text-white uppercase leading-none">
                  ITPI
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm uppercase tracking-wider">
                  Sports 2027
                </span>
              </div>
              <p className="text-[11px] font-semibold tracking-[0.25em] text-blue-200 uppercase mt-1">
                Uttar Pradesh Regional Chapter
              </p>
            </div>
          </div>
        </div>

        {/* Center Content Section */}
        <div className="relative z-10 my-10 lg:my-auto max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm backdrop-blur-sm">
            <span>Institute of Town Planners, India</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-5">
            Welcome Back, <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-rose-300">
              Admin
            </span>
          </h1>

          <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed font-light mb-8 max-w-md">
            Central tournament control portal for 16 state chapters, player accreditations, fixtures, and Bank of Baroda accounts reconciliation for the 2nd National Sports Meet in Lucknow.
          </p>

         
        </div>

        {/* Bottom Sub-footer */}
        <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-blue-200/60 font-semibold">
          <span>Lucknow, Uttar Pradesh</span>
          <span className="text-amber-300/80">ITPI SPORTS MEET 2027.</span>
        </div>
      </div>

      {/* RIGHT HALF: Refined Off-White & Soft Blue Tone with Floating Card */}
      <div className="relative w-full lg:w-1/2 min-h-screen flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e8eef8] overflow-hidden">
        {/* Soft background aesthetic circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-blue-900/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-red-900/5 pointer-events-none" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-red-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Floating White Card */}
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(15,61,140,0.14)] border border-slate-200/80 relative z-10">
          
          {/* Centered Logo & Title */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="relative mb-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#0f3d8c] to-[#dc2626] p-0.5 shadow-lg shadow-blue-950/15">
                <div className="w-full h-full bg-white rounded-[18px] p-2 flex items-center justify-center">
                  <img src={logoImg} alt="ITPI Emblem" className="w-full h-24 object-contain" />
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0f3d8c] text-[10px] font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3 h-3 text-[#0f3d8c]" />
              <span>Official Organizing Committee</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-slate-900 tracking-tight">
              Admin Portal
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Sign in to manage the ITPI National Sports Meet 2027.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-blue-900/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin.sports27@itpi.org.in"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#f0f4fa] border border-slate-200/80 focus:border-[#0f3d8c] focus:bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3d8c]/15 transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-blue-900/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#f0f4fa] border border-slate-200/80 focus:border-[#0f3d8c] focus:bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3d8c]/15 transition-all placeholder:text-slate-400 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me & Auto-fill */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none font-medium">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#0f3d8c] focus:ring-[#0f3d8c] w-4 h-4 cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleFillDemo}
                className="text-[11px] font-bold text-[#0f3d8c] hover:text-[#b70d2b] transition-colors cursor-pointer"
              >
                Auto-fill Demo
              </button>
            </div>

            {/* Dual Gradient Blue-to-Crimson Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#0f3d8c] via-[#1b439c] to-[#b70d2b] hover:from-[#0a2c66] hover:via-[#133580] hover:to-[#960921] active:scale-[0.99] text-white font-bold text-sm shadow-lg shadow-blue-900/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer info below card */}
        <div className="mt-8 text-center text-xs text-slate-500 relative z-10 space-y-1">
          <p>© 2026–2027 ITPI National Sports Meet • UP Regional Chapter</p>
          <p className="text-[11px] text-slate-400">Host City: Lucknow • 8th – 10th January 2027</p>
        </div>
      </div>
    </div>
  );
}
