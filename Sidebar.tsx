import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Navigation, 
  TrafficCone, 
  Clock, 
  Truck, 
  Zap, 
  Bot, 
  Fuel, 
  CloudRain, 
  BarChart3, 
  Settings,
  ChevronLeft, 
  ChevronRight,
  BrainCircuit,
  UserCheck,
  X,
  Globe,
  User,
  BookOpen
} from 'lucide-react';
import { DocumentationModal } from './DocumentationModal';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  const adminNavItems = [
    { path: '/', label: 'Admin Executive Command', icon: LayoutDashboard },
    { path: '/fleet', label: 'Fleet & Driver Dispatch', icon: Truck },
    { path: '/routes', label: 'Route Optimizer', icon: Navigation },
    { path: '/traffic', label: 'Traffic Prediction', icon: TrafficCone },
    { path: '/delays', label: 'Delay Predictor', icon: Clock },
    { path: '/fleet-ai', label: 'AI Fleet Optimization', icon: Zap },
    { path: '/fuel', label: 'Fuel & EV Calculator', icon: Fuel },
    { path: '/weather', label: 'Weather Impact', icon: CloudRain },
    { path: '/chat', label: 'AI Mobility Copilot', icon: Bot },
    { path: '/analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { path: '/profile', label: 'User Profile & Security', icon: User },
    { path: '/settings', label: 'System Settings', icon: Settings },
    { path: '/landing', label: 'Public Portal / Landing', icon: Globe },
  ];

  const managerNavItems = [
    { path: '/', label: 'Manager Dashboard', icon: LayoutDashboard },
    { path: '/fleet', label: 'Fleet & Driver Dispatch', icon: Truck },
    { path: '/routes', label: 'Route Optimizer', icon: Navigation },
    { path: '/traffic', label: 'Traffic Prediction', icon: TrafficCone },
    { path: '/delays', label: 'Delay Predictor', icon: Clock },
    { path: '/fleet-ai', label: 'AI Fleet Optimization', icon: Zap },
    { path: '/fuel', label: 'Fuel & EV Calculator', icon: Fuel },
    { path: '/weather', label: 'Weather Impact', icon: CloudRain },
    { path: '/chat', label: 'AI Mobility Copilot', icon: Bot },
    { path: '/analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { path: '/profile', label: 'My Profile', icon: User },
    { path: '/settings', label: 'Settings', icon: Settings },
    { path: '/landing', label: 'Public Portal / Landing', icon: Globe },
  ];

  const driverNavItems = [
    { path: '/', label: 'Driver Cockpit', icon: UserCheck },
    { path: '/routes', label: 'My Route & Navigation', icon: Navigation },
    { path: '/traffic', label: 'Traffic & Road Alerts', icon: TrafficCone },
    { path: '/weather', label: 'Weather & Hazards', icon: CloudRain },
    { path: '/chat', label: 'AI Mobility Copilot', icon: Bot },
    { path: '/profile', label: 'My Profile', icon: User },
    { path: '/settings', label: 'Shift Settings', icon: Settings },
    { path: '/landing', label: 'Public Portal / Landing', icon: Globe },
  ];

  const navItems = user?.role === 'Admin' ? adminNavItems : user?.role === 'Driver' ? driverNavItems : managerNavItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white dark:bg-slate-950/80 lg:bg-slate-50 dark:lg:bg-slate-950/50 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 flex flex-col shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'} w-64`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20 shrink-0">
              <BrainCircuit className="w-6 h-6 animate-pulse" />
            </div>
            {(!isCollapsed || isOpen) && (
              <div className="flex flex-col">
                <span className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight leading-none">
                  MoveMind <span className="text-indigo-600 dark:text-indigo-400">AI</span>
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  Smart Mobility
                </span>
              </div>
            )}
          </div>

          {/* Desktop collapse toggle / Mobile close */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:block p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Nav Menu */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-lg font-medium text-xs transition-all ${
                    isActive
                      ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shadow-md shadow-indigo-500/10'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`
                }
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {(!isCollapsed || isOpen) && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* AI Live Engine & Role Status Footer */}
        {(!isCollapsed || isOpen) && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
            <button
              onClick={() => setIsDocsOpen(true)}
              className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-600/10 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-indigo-500" />
              <span>System Docs & API</span>
            </button>

            <div className="bg-slate-100 dark:bg-gradient-to-br dark:from-indigo-900/50 dark:to-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-indigo-500/20">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-indigo-700 dark:text-indigo-300 font-bold uppercase tracking-wider">
                  {user?.role === 'Driver' ? 'ACTIVE SHIFT' : 'FLEET DISPATCH'}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {user?.role === 'Driver' ? 'On Duty • MM-TRK-901 EV' : user?.role === 'Admin' ? 'System Administrator' : 'Pro Fleet Manager • 12 Active'}
              </p>
              <div className="mt-2.5 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="bg-indigo-600 dark:bg-indigo-500 h-full w-4/5 rounded-full" />
              </div>
            </div>
          </div>
        )}
      </aside>

      <DocumentationModal
        isOpen={isDocsOpen}
        onClose={() => setIsDocsOpen(false)}
      />
    </>
  );
};

