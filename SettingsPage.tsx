import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Settings as SettingsIcon, 
  Sun, 
  Moon, 
  User, 
  Bell, 
  Shield, 
  Sliders, 
  BrainCircuit, 
  Key, 
  Save, 
  CheckCircle2, 
  Globe, 
  Smartphone, 
  Gauge, 
  Database,
  Palette,
  Sparkles,
  Layers,
  Lock,
  Zap,
  Check
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const { theme, setTheme, toggleTheme } = useTheme();

  // Active filter tab (defaults to 'all' so ALL components are open & visible!)
  const [activeFilter, setActiveFilter] = useState<'all' | 'appearance' | 'account' | 'fleet' | 'ai' | 'notifications' | 'security'>('all');

  // Preferences State
  const [distanceUnit, setDistanceUnit] = useState<'km' | 'miles'>('km');
  const [temperatureUnit, setTemperatureUnit] = useState<'celsius' | 'fahrenheit'>('celsius');
  const [autoRefreshInterval, setAutoRefreshInterval] = useState('30');
  const [defaultMapLayer, setDefaultMapLayer] = useState('voyager');
  const [accentColor, setAccentColor] = useState('indigo');
  const [layoutDensity, setLayoutDensity] = useState<'comfortable' | 'compact'>('comfortable');

  // Profile State
  const [name, setName] = useState(user?.name || 'Sarah Jenkins');
  const [email, setEmail] = useState(user?.email || 'user@gmail.com');

  // Notification States
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [delayNotifications, setDelayNotifications] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [fuelWarnings, setFuelWarnings] = useState(true);

  // AI Copilot Preferences
  const [geminiModel, setGeminiModel] = useState('gemini-2.5-flash');
  const [autoRouteOptimize, setAutoRouteOptimize] = useState(true);
  const [voiceFeedback, setVoiceFeedback] = useState(true);

  // Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);

  // Toast notification
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 3500);
  };

  const scrollToSection = (id: string) => {
    setActiveFilter('all');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const isVisible = (section: string) => {
    return activeFilter === 'all' || activeFilter === section;
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <SettingsIcon className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">System Settings</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                All Modules Open
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Configure light & dark theme modes, account profile, fleet maps, AI copilot, and security controls.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Theme Toggle in Header */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            title="Toggle Light / Dark Mode"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Switch to Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span>Switch to Dark</span>
              </>
            )}
          </button>

          <button
            onClick={handleSaveSettings}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>

      {/* Save Success Toast */}
      {showSavedToast && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold animate-fadeIn shadow-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <span>All system settings and theme preferences have been saved successfully!</span>
        </div>
      )}

      {/* Component Filter / Navigation Bar */}
      <div className="sticky top-20 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveFilter('all')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>All Components</span>
        </button>

        <button
          onClick={() => { setActiveFilter('appearance'); scrollToSection('section-appearance'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'appearance'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Appearance & Theme</span>
        </button>

        <button
          onClick={() => { setActiveFilter('account'); scrollToSection('section-account'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'account'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Account & Profile</span>
        </button>

        <button
          onClick={() => { setActiveFilter('fleet'); scrollToSection('section-fleet'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'fleet'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Fleet & Maps</span>
        </button>

        <button
          onClick={() => { setActiveFilter('ai'); scrollToSection('section-ai'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'ai'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BrainCircuit className="w-4 h-4" />
          <span>AI Copilot Engine</span>
        </button>

        <button
          onClick={() => { setActiveFilter('notifications'); scrollToSection('section-notifications'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'notifications'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Alerts & Notifications</span>
        </button>

        <button
          onClick={() => { setActiveFilter('security'); scrollToSection('section-security'); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeFilter === 'security'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Security & Password</span>
        </button>
      </div>

      {/* SETTINGS COMPONENTS CONTAINER - ALL OPEN & VISIBLE */}
      <div className="space-y-6">

        {/* 1. APPEARANCE & THEME COMPONENT */}
        {isVisible('appearance') && (
          <div id="section-appearance" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Appearance & Theme Settings</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Switch between Light and Dark mode, preview canvas styles, and choose UI density.
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400">
                Active Theme: {theme.toUpperCase()}
              </span>
            </div>

            {/* Theme Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Light Mode Selection Card */}
              <div
                onClick={() => setTheme('light')}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative overflow-hidden ${
                  theme === 'light'
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-slate-800/90 ring-2 ring-indigo-500/30 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
                      <Sun className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">Light Mode</h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Crisp, high-contrast bright canvas</p>
                    </div>
                  </div>
                  {theme === 'light' ? (
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                      <Check className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-700" />
                  )}
                </div>

                {/* Preview Box */}
                <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 text-slate-800 shadow-inner">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                    <span>LIGHT CANVAS PREVIEW</span>
                    <span className="text-indigo-600">Clean & Bright</span>
                  </div>
                  <div className="h-2 w-3/4 bg-slate-200 rounded-full" />
                  <div className="h-2 w-1/2 bg-slate-100 rounded-full" />
                </div>
              </div>

              {/* Dark Mode Selection Card */}
              <div
                onClick={() => setTheme('dark')}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative overflow-hidden ${
                  theme === 'dark'
                    ? 'border-indigo-600 bg-indigo-950/40 dark:bg-slate-800/90 ring-2 ring-indigo-500/30 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Moon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">Dark Mode</h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Sleek, dark slate atmosphere</p>
                    </div>
                  </div>
                  {theme === 'dark' ? (
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                      <Check className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-700" />
                  )}
                </div>

                {/* Preview Box */}
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2 text-slate-200 shadow-inner">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                    <span>DARK CANVAS PREVIEW</span>
                    <span className="text-indigo-400">Tactical Slate</span>
                  </div>
                  <div className="h-2 w-3/4 bg-slate-800 rounded-full" />
                  <div className="h-2 w-1/2 bg-slate-900 rounded-full" />
                </div>
              </div>
            </div>

            {/* Accent Color Palette Selector */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Primary System Accent Color</h3>
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { id: 'indigo', name: 'Indigo Blue', class: 'bg-indigo-600' },
                  { id: 'emerald', name: 'Emerald Green', class: 'bg-emerald-600' },
                  { id: 'cyan', name: 'Cyan Tech', class: 'bg-cyan-600' },
                  { id: 'violet', name: 'Royal Violet', class: 'bg-violet-600' },
                  { id: 'rose', name: 'Rose Red', class: 'bg-rose-600' },
                ].map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setAccentColor(color.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      accentColor === color.id
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-slate-800 text-slate-900 dark:text-white ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${color.class}`} />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Layout Density */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">UI Spacing Density</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label 
                  onClick={() => setLayoutDensity('comfortable')}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    layoutDensity === 'comfortable'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-slate-800/50'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                  }`}
                >
                  <input
                    type="radio"
                    name="density"
                    checked={layoutDensity === 'comfortable'}
                    onChange={() => setLayoutDensity('comfortable')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Comfortable Layout (Default)</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Spacious padding and comfortable map viewports</p>
                  </div>
                </label>

                <label 
                  onClick={() => setLayoutDensity('compact')}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    layoutDensity === 'compact'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-slate-800/50'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                  }`}
                >
                  <input
                    type="radio"
                    name="density"
                    checked={layoutDensity === 'compact'}
                    onChange={() => setLayoutDensity('compact')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Compact Data Dense</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Higher information density for monitoring multi-fleets</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* 2. ACCOUNT & PROFILE COMPONENT */}
        {isVisible('account') && (
          <div id="section-account" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Account & User Profile</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage personal identity credentials, contact info, and role access.
                </p>
              </div>
            </div>

            {/* User Profile Card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt={user?.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500 shadow-md"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{user?.name || name}</h3>
                    <span className="px-2.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-extrabold">
                      {user?.role || 'Fleet Manager'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email || email}</p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="text-[10px] text-slate-400 font-mono">User ID:</span>
                    <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-mono text-indigo-600 dark:text-indigo-300 font-bold">
                      {user?.id || 'USR-1001'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
              >
                Change Avatar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. FLEET & MAPS DEFAULTS COMPONENT */}
        {isVisible('fleet') && (
          <div id="section-fleet" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Fleet System & Maps Defaults</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Telemetry measuring units, map rendering tiles, and auto-sync rates.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Distance Units */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Distance Units</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDistanceUnit('km')}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      distanceUnit === 'km'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Kilometers (km/h)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDistanceUnit('miles')}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      distanceUnit === 'miles'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Miles (mph)
                  </button>
                </div>
              </div>

              {/* Temperature Units */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Temperature Units</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTemperatureUnit('celsius')}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      temperatureUnit === 'celsius'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Celsius (°C)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTemperatureUnit('fahrenheit')}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      temperatureUnit === 'fahrenheit'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Fahrenheit (°F)
                  </button>
                </div>
              </div>

              {/* Map Tile Theme */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Default Map Tile Provider</label>
                <select
                  value={defaultMapLayer}
                  onChange={(e) => setDefaultMapLayer(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="voyager">CartoDB Voyager (Light & High Contrast Roads)</option>
                  <option value="darkmatter">CartoDB Dark Matter (Tactical Dark Mode Map)</option>
                  <option value="osm">OpenStreetMap Standard</option>
                </select>
              </div>

              {/* Auto Refresh Interval */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">GPS Telemetry Auto-Sync Rate</label>
                <select
                  value={autoRefreshInterval}
                  onChange={(e) => setAutoRefreshInterval(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="10">Every 10 Seconds (High Precision)</option>
                  <option value="30">Every 30 Seconds (Recommended)</option>
                  <option value="60">Every 60 Seconds (Data Saver)</option>
                  <option value="manual">Manual Refresh Only</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 4. AI COPILOT ENGINE COMPONENT */}
        {isVisible('ai') && (
          <div id="section-ai" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">4. AI Mobility Copilot Engine</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select Gemini AI models and enable automated traffic rerouting.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Gemini AI Engine Model</label>
                <select
                  value={geminiModel}
                  onChange={(e) => setGeminiModel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Ultra-fast real-time rerouting)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep analytical fleet reasoning)</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Automated Traffic Rerouting</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Instantly recalculate routes when traffic jams occur</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoRouteOptimize}
                    onChange={(e) => setAutoRouteOptimize(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Voice Guidance & Audio Alerts</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Spoken dispatch announcements for active drivers</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={voiceFeedback}
                    onChange={(e) => setVoiceFeedback(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. NOTIFICATIONS & ALERTS COMPONENT */}
        {isVisible('notifications') && (
          <div id="section-notifications" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">5. Logistics Notifications & Alerts</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage popups and email alerts for delays, severe weather, and battery thresholds.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Email Dispatch Digests</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Receive daily summary emails of driver ETA performance</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Delay & Congestion Alerts</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Trigger warnings when a vehicle is delayed by 15+ minutes</p>
                </div>
                <input
                  type="checkbox"
                  checked={delayNotifications}
                  onChange={(e) => setDelayNotifications(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Severe Weather Disruptions</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Alert drivers when heavy storm fronts affect active corridors</p>
                </div>
                <input
                  type="checkbox"
                  checked={weatherAlerts}
                  onChange={(e) => setWeatherAlerts(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Low Fuel & EV Battery Warning</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Alert when vehicle charge drops below 15%</p>
                </div>
                <input
                  type="checkbox"
                  checked={fuelWarnings}
                  onChange={(e) => setFuelWarnings(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* 6. SECURITY & PASSWORD COMPONENT */}
        {isVisible('security') && (
          <div id="section-security" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6 transition-all scroll-mt-36">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">6. Security & Password Update</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Update account password and manage two-factor authentication.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Enforce mobile app OTP for login access</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={twoFactorAuth}
                    onChange={(e) => setTwoFactorAuth(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Active Login Session:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Current Device (Verified)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
