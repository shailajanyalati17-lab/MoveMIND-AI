import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { vehicleService, deliveryService } from '../services/api';
import { Vehicle, Delivery } from '../types';
import { 
  Search, 
  Truck, 
  User, 
  Navigation, 
  Settings, 
  Sun, 
  Moon, 
  X, 
  ArrowRight, 
  MapPin, 
  Sparkles, 
  Command, 
  CloudRain, 
  BarChart2, 
  Bot,
  Zap,
  Clock,
  Shield,
  Layers,
  Fuel
} from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

interface PageResult {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: React.ReactNode;
  category: string;
}

interface CommandResult {
  id: string;
  title: string;
  description: string;
  action: () => void;
  icon: React.ReactNode;
  category: string;
}

const STATIC_PAGES: PageResult[] = [
  {
    id: 'p-dashboard',
    title: 'Live Fleet Dashboard',
    description: 'Real-time telemetry, active vehicles map, and dispatch metrics.',
    path: '/',
    icon: <BarChart2 className="w-4 h-4 text-indigo-500" />,
    category: 'Pages'
  },
  {
    id: 'p-route-opt',
    title: 'AI Route Optimizer',
    description: 'Calculate weather and gradient-aware optimal routes.',
    path: '/route-optimizer',
    icon: <Navigation className="w-4 h-4 text-cyan-500" />,
    category: 'Pages'
  },
  {
    id: 'p-traffic',
    title: 'Traffic AI Predictor',
    description: 'Predict bottleneck congestion along key highways.',
    path: '/traffic-prediction',
    icon: <Clock className="w-4 h-4 text-amber-500" />,
    category: 'Pages'
  },
  {
    id: 'p-delay',
    title: 'Delay Risk Predictor',
    description: 'AI model predicting late arrival probabilities.',
    path: '/delay-prediction',
    icon: <Zap className="w-4 h-4 text-rose-500" />,
    category: 'Pages'
  },
  {
    id: 'p-fleet',
    title: 'Fleet Management',
    description: 'View, filter, edit, and add fleet vehicles.',
    path: '/fleet',
    icon: <Truck className="w-4 h-4 text-indigo-500" />,
    category: 'Pages'
  },
  {
    id: 'p-fleet-ai',
    title: 'AI Fleet Optimization',
    description: 'Smart vehicle reassignments & workload balancing.',
    path: '/fleet-ai',
    icon: <Sparkles className="w-4 h-4 text-purple-500" />,
    category: 'Pages'
  },
  {
    id: 'p-chat',
    title: 'AI Copilot Assistant',
    description: 'Conversational assistant for logistics and rerouting.',
    path: '/chat',
    icon: <Bot className="w-4 h-4 text-emerald-500" />,
    category: 'Pages'
  },
  {
    id: 'p-fuel',
    title: 'Fuel & EV Range Calculator',
    description: 'Calculate battery discharge rates and fuel costs.',
    path: '/fuel',
    icon: <Fuel className="w-4 h-4 text-emerald-500" />,
    category: 'Pages'
  },
  {
    id: 'p-weather',
    title: 'Weather Impact Analysis',
    description: 'Precipitation, wind, and grip degradation impact.',
    path: '/weather',
    icon: <CloudRain className="w-4 h-4 text-cyan-500" />,
    category: 'Pages'
  },
  {
    id: 'p-analytics',
    title: 'Analytics & Reports',
    description: 'Historical trip logs, driver efficiency, and emissions.',
    path: '/analytics',
    icon: <Layers className="w-4 h-4 text-indigo-500" />,
    category: 'Pages'
  },
  {
    id: 'p-settings',
    title: 'System Settings',
    description: 'Appearance, themes, account profile, and security.',
    path: '/settings',
    icon: <Settings className="w-4 h-4 text-slate-500" />,
    category: 'Pages'
  }
];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = ''
}) => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState(initialQuery);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);

      // Load vehicles and deliveries for live indexing
      vehicleService.getVehicles().then(setVehicles).catch(console.error);
      deliveryService.getDeliveries().then(setDeliveries).catch(console.error);
    }
  }, [isOpen]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  if (!isOpen) return null;

  const handleSelectPage = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleSelectVehicle = (vehicleNumber: string) => {
    navigate(`/fleet?search=${encodeURIComponent(vehicleNumber)}`);
    onClose();
  };

  const handleSelectDriver = (driverName: string) => {
    navigate(`/fleet?search=${encodeURIComponent(driverName)}`);
    onClose();
  };

  const handleSelectDelivery = (trackingId: string) => {
    navigate(`/fleet?search=${encodeURIComponent(trackingId)}`);
    onClose();
  };

  const q = query.trim().toLowerCase();

  // Filter Pages
  const filteredPages = STATIC_PAGES.filter(p => 
    !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );

  // Filter Vehicles
  const filteredVehicles = vehicles.filter(v =>
    !q || 
    v.vehicleNumber.toLowerCase().includes(q) || 
    v.driverName.toLowerCase().includes(q) || 
    v.fuelType.toLowerCase().includes(q) || 
    v.location.city.toLowerCase().includes(q)
  );

  // Filter Drivers
  const driverSet = new Map<string, Vehicle>();
  vehicles.forEach(v => {
    if (v.driverName && !driverSet.has(v.driverName)) {
      driverSet.set(v.driverName, v);
    }
  });

  const filteredDrivers = Array.from(driverSet.values()).filter(v =>
    !q || v.driverName.toLowerCase().includes(q)
  );

  // Filter Deliveries
  const filteredDeliveries = deliveries.filter(d =>
    !q ||
    d.trackingId.toLowerCase().includes(q) ||
    d.pickup.toLowerCase().includes(q) ||
    d.destination.toLowerCase().includes(q) ||
    d.cargoType.toLowerCase().includes(q)
  );

  // Commands
  const commands: CommandResult[] = [
    {
      id: 'cmd-theme',
      title: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      description: `Toggle theme from ${theme} mode`,
      action: () => { toggleTheme(); onClose(); },
      icon: theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />,
      category: 'Commands'
    },
    {
      id: 'cmd-theme-settings',
      title: 'Theme & Appearance Settings',
      description: 'Configure light and dark mode colors & density',
      action: () => { navigate('/settings#section-appearance'); onClose(); },
      icon: <Settings className="w-4 h-4 text-indigo-500" />,
      category: 'Commands'
    }
  ].filter(c => !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));

  const totalResults = filteredPages.length + filteredVehicles.length + filteredDrivers.length + filteredDeliveries.length + commands.length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 md:p-10 animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
          <Search className="w-5 h-5 text-indigo-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vehicles, drivers, routes, pages, or commands (Ctrl + K)..."
            className="w-full bg-transparent text-sm md:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-all cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-6 divide-y divide-slate-100 dark:divide-slate-800/60 flex-1">
          {totalResults === 0 && (
            <div className="p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 mx-auto flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No results found for "{query}"</p>
              <p className="text-xs text-slate-400">Try searching for a vehicle number like <code className="text-indigo-500 font-mono">MM-TRK-901</code>, driver name <code className="text-indigo-500 font-mono">Elena</code>, or page <code className="text-indigo-500 font-mono">Route Optimizer</code>.</p>
            </div>
          )}

          {/* Quick Commands */}
          {commands.length > 0 && (
            <div className="space-y-2 pt-2 first:pt-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Command className="w-3 h-3 text-indigo-500" />
                <span>Quick Commands</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {commands.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={cmd.action}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                        {cmd.icon}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{cmd.title}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{cmd.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* System Pages */}
          {filteredPages.length > 0 && (
            <div className="space-y-2 pt-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-indigo-500" />
                <span>System Modules ({filteredPages.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredPages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => handleSelectPage(page.path)}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
                      {page.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">{page.title}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{page.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Fleet Vehicles */}
          {filteredVehicles.length > 0 && (
            <div className="space-y-2 pt-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3 h-3 text-indigo-500" />
                  <span>Fleet Vehicles ({filteredVehicles.length})</span>
                </span>
                <span className="text-[10px] text-indigo-500 font-medium">Click to open in Fleet Manager</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredVehicles.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handleSelectVehicle(v.vehicleNumber)}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                        <Truck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-black font-mono text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{v.vehicleNumber}</p>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            v.status === 'In Transit' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' :
                            v.status === 'Available' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                            'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          }`}>
                            {v.status}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                            {v.fuelType}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                          <span>Driver: <strong className="text-slate-700 dark:text-slate-200">{v.driverName}</strong></span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-400" /> {v.location.city}</span>
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Drivers */}
          {filteredDrivers.length > 0 && (
            <div className="space-y-2 pt-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <User className="w-3 h-3 text-indigo-500" />
                <span>Drivers ({filteredDrivers.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredDrivers.map((v) => (
                  <button
                    key={v.driverName}
                    onClick={() => handleSelectDriver(v.driverName)}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">{v.driverName}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Assigned: <span className="font-mono font-bold text-indigo-500">{v.vehicleNumber}</span> ({v.location.city})</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Deliveries */}
          {filteredDeliveries.length > 0 && (
            <div className="space-y-2 pt-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Navigation className="w-3 h-3 text-indigo-500" />
                <span>Active Deliveries & Cargo ({filteredDeliveries.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredDeliveries.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => handleSelectDelivery(d.trackingId)}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50 dark:hover:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 text-left transition-all group cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">{d.trackingId}</span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold">ETA: {d.eta}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">({d.cargoType})</span>
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1.5">
                        <span>{d.pickup}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                        <span className="font-bold text-slate-900 dark:text-white">{d.destination}</span>
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Quick Instructions */}
        <div className="p-3 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-5">
          <div className="flex items-center gap-3">
            <span>Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border rounded text-[10px] font-mono shadow-xs">ESC</kbd> to close</span>
            <span>Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border rounded text-[10px] font-mono shadow-xs">Ctrl + K</kbd> anytime</span>
          </div>
          <span className="font-medium text-indigo-600 dark:text-indigo-400">{totalResults} items indexed</span>
        </div>
      </div>
    </div>
  );
};
