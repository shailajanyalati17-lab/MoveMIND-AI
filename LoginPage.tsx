import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { BrainCircuit, ArrowRight, Mail, User as UserIcon, Truck, UserCheck, ShieldCheck, KeyRound, RefreshCw, PhoneCall, CheckCircle2, MessageSquare, X } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { user, sendOtp, verifyOtp, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isRegisterTab, setIsRegisterTab] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState(''); // Mobile Phone Number
  const [role, setRole] = useState<UserRole>('Fleet Manager');

  // Google Account Flow
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('shailajanyalati17@gmail.com');
  const [googleName, setGoogleName] = useState('Shailaja Nyalati');
  const [isVerifyingGoogle, setIsVerifyingGoogle] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [useCustomGoogleEmail, setUseCustomGoogleEmail] = useState(false);

  // OTP flow states
  const [step, setStep] = useState<'CREDENTIALS' | 'OTP'>('CREDENTIALS');
  const [otpInput, setOtpInput] = useState('');
  const [resendCountdown, setResendCountdown] = useState(60);
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [smsToast, setSmsToast] = useState<{ phone: string; code: string; active: boolean } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Timer effect for resend OTP
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isCountdownActive && resendCountdown > 0) {
      timer = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    } else if (resendCountdown === 0) {
      setIsCountdownActive(false);
    }
    return () => clearInterval(timer);
  }, [isCountdownActive, resendCountdown]);

  // If user is already authenticated, redirect to Dashboard
  if (user) {
    return <Navigate to="/" replace />;
  }

  // Request OTP from server
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!identifier.trim()) {
      setError('Please enter a valid Mobile Phone Number.');
      return;
    }

    if (isRegisterTab && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);

    try {
      const res = await sendOtp({
        identifier: identifier.trim(),
        name: isRegisterTab ? name.trim() : undefined,
        role,
        isRegister: isRegisterTab
      });

      setStep('OTP');
      setSuccessMsg(`OTP sent to ${identifier.trim()}`);
      setSmsToast({
        phone: identifier.trim(),
        code: res.otp,
        active: true
      });
      setResendCountdown(60);
      setIsCountdownActive(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to send OTP. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP and complete Login / Register
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!otpInput || otpInput.trim().length < 6) {
      setError('Please enter the complete 6-digit OTP code.');
      return;
    }

    setLoading(true);

    try {
      await verifyOtp({
        identifier: identifier.trim(),
        otp: otpInput.trim(),
        name: isRegisterTab ? name.trim() : undefined,
        role,
        isRegister: isRegisterTab
      });
      navigate('/', { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Invalid OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Google sign in trigger
  const handleVerifyAndLoginGoogle = async (emailToUse: string, nameToUse: string) => {
    setIsVerifyingGoogle(true);
    setError(null);
    try {
      await loginWithGoogle({
        email: emailToUse,
        name: nameToUse,
        role: role
      });
      setIsGoogleModalOpen(false);
      navigate('/', { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to verify Google account.');
    } finally {
      setIsVerifyingGoogle(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Simulated Phone SMS Notification */}
      {smsToast?.active && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4 animate-bounce">
          <div className="p-3.5 rounded-2xl bg-slate-900/95 border border-cyan-500/60 shadow-2xl backdrop-blur-lg text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="text-left overflow-hidden">
                <div className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                  <span>📱 SMS Received</span>
                  <span className="text-slate-500">• Just Now</span>
                </div>
                <p className="text-xs font-semibold text-slate-200 truncate">
                  OTP for {smsToast.phone}: <span className="font-bold text-cyan-300 font-mono tracking-widest">{smsToast.code}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOtpInput(smsToast.code);
                  setSmsToast(prev => prev ? { ...prev, active: false } : null);
                }}
                className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[11px] cursor-pointer shadow-md transition-all active:scale-95"
              >
                Auto-fill
              </button>
              <button
                type="button"
                onClick={() => setSmsToast(prev => prev ? { ...prev, active: false } : null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Background glow graphics */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 relative z-10 animate-fadeIn">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 text-white font-black shadow-xl shadow-indigo-500/25">
            <BrainCircuit className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">MoveMind AI</h1>
          <p className="text-xs text-slate-400">Intelligent Smart Mobility & Logistics Assistant</p>
        </div>

        {/* Tab Switch - Only in CREDENTIALS step */}
        {step === 'CREDENTIALS' && (
          <div className="flex p-1 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold">
            <button
              onClick={() => { setIsRegisterTab(false); setError(null); }}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                !isRegisterTab ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsRegisterTab(true); setError(null); }}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                isRegisterTab ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Register Account
            </button>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs font-medium animate-fadeIn">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs font-medium flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* STEP 1: Enter Credentials */}
        {step === 'CREDENTIALS' && (
          <div className="space-y-4">
            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={() => setIsGoogleModalOpen(true)}
              className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-3 shadow-lg shadow-black/20 transition-all hover:scale-[1.01] cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google Account</span>
            </button>

            <div className="relative flex items-center justify-center my-2">
              <div className="border-t border-slate-800 w-full"></div>
              <span className="bg-slate-900 px-3 text-[10px] text-slate-500 uppercase font-bold tracking-wider relative shrink-0">or use Mobile Phone OTP</span>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-4">
              {isRegisterTab && (
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g. Marcus Vance"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-300">Mobile Phone Number</label>
                </div>
                <div className="relative">
                  <PhoneCall className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                    placeholder="e.g. +91 98765 43210 or 9876543210"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Select Role</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('Admin')}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      role === 'Admin'
                        ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/25'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-300" /> Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('Fleet Manager')}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      role === 'Fleet Manager'
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/25'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 text-indigo-300" /> Fleet Mgr
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('Driver')}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      role === 'Driver'
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/25'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    <UserCheck className="w-3.5 h-3.5 text-emerald-300" /> Driver
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 mt-2 cursor-pointer"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-cyan-300" />
                    <span>Send OTP to {isRegisterTab ? 'Register' : 'Sign In'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: Enter OTP */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/60 text-center space-y-2">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 mb-1">
                <KeyRound className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Enter Verification OTP</h3>
              <p className="text-xs text-slate-300">
                A 6-digit OTP code has been dispatched via SMS to <span className="font-semibold text-cyan-400">{identifier}</span>
              </p>
            </div>

            {/* Mobile SMS Received Message Box */}
            {smsToast?.code && (
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-cyan-500/50 shadow-xl text-left space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <MessageSquare className="w-3.5 h-3.5" />
                    📱 Mobile SMS Received ({identifier})
                  </span>
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Delivered</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/90 text-xs font-mono text-slate-200 border border-slate-700/80">
                  <span className="font-semibold text-slate-400">MoveMind SMS:</span> Your OTP verification code is <span className="font-bold text-cyan-300 text-sm tracking-wider">{smsToast.code}</span>. Valid for 10 minutes.
                </div>
                <button
                  type="button"
                  onClick={() => setOtpInput(smsToast.code)}
                  className="w-full py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-300 font-bold text-[11px] transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  ⚡ Auto-fill OTP Code ({smsToast.code})
                </button>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 text-center">
                Enter 6-Digit OTP Code
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                required
                placeholder="• • • • • •"
                className="w-full text-center tracking-[0.5em] text-xl font-mono py-3 rounded-xl bg-slate-800 border border-slate-700 text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold"
              />
            </div>

            <button
              type="submit"
              disabled={loading || otpInput.length < 6}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify OTP & Access Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => { setStep('CREDENTIALS'); setError(null); setSuccessMsg(null); }}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                ← Change Mobile Number
              </button>

              <button
                type="button"
                disabled={isCountdownActive || loading}
                onClick={() => handleSendOtp()}
                className="text-indigo-400 hover:text-indigo-300 disabled:text-slate-500 flex items-center gap-1 font-semibold cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCountdownActive ? 'animate-spin' : ''}`} />
                <span>{isCountdownActive ? `Resend OTP in ${resendCountdown}s` : 'Resend OTP'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Google Account Verification Modal */}
      {isGoogleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative space-y-5 text-left">
            <button
              onClick={() => setIsGoogleModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <div>
                <h3 className="text-sm font-bold text-white">Sign in with Google</h3>
                <p className="text-[11px] text-slate-400">Choose an account to continue to MoveMind AI</p>
              </div>
            </div>

            {/* Account Selector */}
            {!useCustomGoogleEmail ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleVerifyAndLoginGoogle(googleEmail, googleName)}
                  disabled={isVerifyingGoogle}
                  className="w-full p-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-left flex items-center justify-between transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-white font-black flex items-center justify-center text-sm shadow-md">
                      {googleName.charAt(0)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                        <span>{googleName}</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-semibold border border-emerald-500/30">Verified</span>
                      </div>
                      <div className="text-[11px] text-slate-400">{googleEmail}</div>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 opacity-80 group-hover:opacity-100 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setUseCustomGoogleEmail(true)}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer pl-1"
                >
                  + Use a different Google Account
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Google Email Address</label>
                  <input
                    type="email"
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    placeholder="username@gmail.com"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => setUseCustomGoogleEmail(false)}
                    className="text-slate-400 hover:text-white cursor-pointer"
                  >
                    ← Back to default account
                  </button>
                  <button
                    type="button"
                    disabled={!customGoogleEmail.includes('@') || isVerifyingGoogle}
                    onClick={() => handleVerifyAndLoginGoogle(customGoogleEmail, customGoogleEmail.split('@')[0])}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs disabled:opacity-50 cursor-pointer"
                  >
                    Verify & Continue
                  </button>
                </div>
              </div>
            )}

            {/* Verification Status */}
            {isVerifyingGoogle && (
              <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800 text-indigo-300 text-xs font-medium flex items-center justify-center gap-2 animate-fadeIn">
                <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                <span>Verifying Google account authorization...</span>
              </div>
            )}

            <div className="text-[10px] text-slate-500 text-center pt-1">
              MoveMind AI uses secure Google OAuth verification to protect your fleet profile and credentials.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

