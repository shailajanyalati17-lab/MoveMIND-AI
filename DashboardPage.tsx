import React, { useState, useEffect } from 'react';
import { dashboardService, deliveryService } from '../services/api';
import { DashboardMetrics, Delivery, Vehicle } from '../types';
import { useAuth } from '../context/AuthContext';
import { MapVisualizer } from '../components/MapVisualizer';
import { exportFleetPdfReport, exportFleetExcelReport } from '../utils/reportExporter';
import { 
  Truck, 
  PackageCheck, 
  Fuel, 
  TrendingUp, 
  Clock, 
  CloudRain, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle,
  Eye,
  User,
  MapPin,
  Package,
  X,
  Navigation,
  ShieldCheck,
  AlertTriangle,
  Battery,
  Award,
  Zap,
  PhoneCall,
  CheckSquare,
  Activity,
  DollarSign,
  FileText,
  Download,
  Settings,
  Brain,
  Layers,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid
} from 'recharts';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [recentDeliveries, setRecentDeliveries] = useState<Delivery[]>([]);
  const [activeVehicles, setActiveVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);

  // Driver Pre-trip Checklist state
  const [checklist, setChecklist] = useState({
    tires: true,
    battery: true,
    brakes: true,
    cargoLock: true,
  });

  // Emergency SOS Modal state for Driver
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [sosSent, setSosSent] = useState(false);

  const fetchDashboard = async () => {
    try {
      const data = await dashboardService.getDashboardData();
      setMetrics(data.metrics);
      setRecentDeliveries(data.recentDeliveries);
      setActiveVehicles(data.activeVehiclesList);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: Delivery['status']) => {
    try {
      await deliveryService.updateDelivery(id, { status: newStatus });
      if (selectedDelivery && selectedDelivery.id === id) {
        setSelectedDelivery({ ...selectedDelivery, status: newStatus });
      }
      fetchDashboard();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const deliveryTrendData = [
    { day: 'Mon', completed: 42, delayed: 2 },
    { day: 'Tue', completed: 58, delayed: 4 },
    { day: 'Wed', completed: 65, delayed: 1 },
    { day: 'Thu', completed: 50, delayed: 3 },
    { day: 'Fri', completed: 72, delayed: 5 },
    { day: 'Sat', completed: 80, delayed: 2 },
    { day: 'Sun', completed: 45, delayed: 1 },
  ];

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-semibold text-slate-400">Initializing Mobility Dashboard...</p>
      </div>
    );
  }

  // ==========================================
  // DRIVER DASHBOARD VIEW
  // ==========================================
  if (user?.role === 'Driver') {
    const activeDriverDelivery = recentDeliveries[0] || {
      id: 'del-driver-1',
      trackingId: 'MM-DEL-8821',
      pickup: 'RGIA Shamshabad Air Cargo',
      destination: 'HITEC City Tech Park Hub',
      status: 'In Transit' as const,
      priority: 'Urgent' as const,
      eta: '22 mins',
      cargoType: 'Pharma Cold Chain Vaccines',
      cargoWeight: 4500,
      driverName: user.name,
      vehicleNumber: 'MM-TRK-901',
      createdAt: new Date().toISOString()
    };

    const completedChecklistCount = Object.values(checklist).filter(Boolean).length;
    const isReadyForTrip = completedChecklistCount === 4;

    return (
      <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
        {/* Driver Shift Welcome Header */}
        <div className="bg-gradient-to-r from-emerald-900/40 via-slate-900 to-indigo-900/40 border border-emerald-500/20 rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Shift Active • On Duty
                </span>
                <span className="text-xs text-slate-400 font-mono">Driver ID: {user.id || 'DRV-882'}</span>
              </div>
              <h1 className="text-2xl font-black text-white">
                Welcome back, {user.name}! 🚛
              </h1>
              <p className="text-xs text-slate-300">
                Assigned Vehicle: <strong className="text-emerald-400 font-mono">MM-TRK-901 EV Truck</strong> • Live Route: <span className="text-white font-medium">RGIA Cargo &rarr; HITEC Hub</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">EV Battery</span>
                <span className="text-sm font-black text-emerald-400 flex items-center justify-center gap-1">
                  <Battery className="w-4 h-4" /> 88% <span className="text-[10px] text-slate-400 font-normal">(320 km)</span>
                </span>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold font-sans">Safety Score</span>
                <span className="text-sm font-black text-indigo-400 flex items-center justify-center gap-1">
                  <Award className="w-4 h-4" /> 98%
                </span>
              </div>
              <button
                onClick={() => setIsSosModalOpen(true)}
                className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/30 cursor-pointer transition-all hover:scale-105"
              >
                <AlertTriangle className="w-4 h-4" /> SOS Emergency
              </button>
            </div>
          </div>
        </div>

        {/* Current Mission & Quick Status Action */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Mission Card */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-indigo-500 tracking-wider">CURRENT ASSIGNED SHIPMENT</span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    {activeDriverDelivery.cargoType}
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[10px] font-bold">
                      {activeDriverDelivery.priority} Priority
                    </span>
                  </h3>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Tracking ID</span>
                <span className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400">{activeDriverDelivery.trackingId}</span>
              </div>
            </div>

            {/* Route & Cargo Specs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" /> Pickup Origin
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{activeDriverDelivery.pickup}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" /> Destination Hub
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{activeDriverDelivery.destination}</p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/50 dark:border-indigo-800/50 space-y-1">
                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Remaining ETA
                </span>
                <p className="text-sm font-black font-mono text-indigo-700 dark:text-indigo-300">{activeDriverDelivery.eta}</p>
              </div>
            </div>

            {/* Driver Interactive Delivery Status Control */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold flex items-center gap-1.5 text-indigo-300">
                  <Activity className="w-4 h-4 text-emerald-400" /> Driver 1-Click Status Update:
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                  Current: {activeDriverDelivery.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">Update status instantly to inform Fleet Dispatch & customer tracking:</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => handleUpdateStatus(activeDriverDelivery.id, 'In Transit')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    activeDriverDelivery.status === 'In Transit'
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-2 ring-indigo-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" /> In Transit
                </button>

                <button
                  onClick={() => handleUpdateStatus(activeDriverDelivery.id, 'Pending')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    activeDriverDelivery.status === 'Pending'
                      ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" /> Arrived Hub
                </button>

                <button
                  onClick={() => handleUpdateStatus(activeDriverDelivery.id, 'Delivered')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    activeDriverDelivery.status === 'Delivered'
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
                </button>

                <button
                  onClick={() => handleUpdateStatus(activeDriverDelivery.id, 'Delayed')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    activeDriverDelivery.status === 'Delayed'
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" /> Delayed
                </button>
              </div>
            </div>
          </div>

          {/* Pre-Trip Driver Inspection Checklist */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-indigo-500" /> Pre-Trip Checklist
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isReadyForTrip ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                }`}>
                  {completedChecklistCount}/4 Verified
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Complete pre-drive safety check before departing.
              </p>

              <div className="space-y-3 mt-4">
                <label className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:border-indigo-500/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checklist.tires}
                    onChange={(e) => setChecklist({ ...checklist, tires: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">Tire Pressure & Tread (32 PSI)</span>
                    <span className="text-[10px] text-slate-400">Inspected all 6 heavy tires</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:border-indigo-500/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checklist.battery}
                    onChange={(e) => setChecklist({ ...checklist, battery: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">EV Battery & Cable Lock</span>
                    <span className="text-[10px] text-slate-400">88% charge & high-voltage lock</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:border-indigo-500/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checklist.brakes}
                    onChange={(e) => setChecklist({ ...checklist, brakes: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">ABS Brake System & Lights</span>
                    <span className="text-[10px] text-slate-400">Brake fluid level & signals active</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:border-indigo-500/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checklist.cargoLock}
                    onChange={(e) => setChecklist({ ...checklist, cargoLock: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">Cold Chain Temp & Door Seal</span>
                    <span className="text-[10px] text-slate-400">-20°C Verified & Seal #9921 lock</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-2">
              {isReadyForTrip ? (
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Vehicle 100% Cleared for Route
                </div>
              ) : (
                <p className="text-[11px] text-amber-500 font-semibold text-center">
                  ⚠️ Complete all 4 safety checks before starting route!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Live Driver Navigation Map Preview & Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-indigo-500" /> Driver Turn-by-Turn GPS Map
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Active route navigation from Shamshabad Cargo to HITEC City.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full font-mono">
                  Speed: 58 km/h
                </span>
              </div>
            </div>

            <MapVisualizer
              vehicles={activeVehicles.slice(0, 1)}
              height="340px"
            />

            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-200 text-xs flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <strong className="font-bold block">Live Traffic Warning on Hyderabad ORR:</strong>
                Slow-moving queue near Gachibowli flyover. Recommended detour via Mindspace Underpass bypass (-4 mins).
              </div>
            </div>
          </div>

          {/* Driver Shift Stats Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" /> Today's Driving Metrics
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Performance metrics logged for current shift.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Distance Covered</span>
                  <p className="text-lg font-black text-slate-900 dark:text-white font-mono">142 km</p>
                  <span className="text-[10px] text-emerald-500 font-bold">2 trips completed</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">On-Time Rate</span>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">98.5%</p>
                  <span className="text-[10px] text-slate-400 font-semibold">0 delays today</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Regen Energy</span>
                  <p className="text-lg font-black text-indigo-600 dark:text-indigo-400 font-mono">14.2 kWh</p>
                  <span className="text-[10px] text-indigo-500 font-bold">Saved on braking</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Eco Score</span>
                  <p className="text-lg font-black text-cyan-600 dark:text-cyan-400 font-mono">95 / 100</p>
                  <span className="text-[10px] text-cyan-500 font-bold">Smooth driving</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs space-y-2">
              <span className="font-extrabold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Driver AI Mobility Tip
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Maintaining steady 60 km/h cruising speed on ORR section increases EV battery efficiency by +12%.
              </p>
            </div>
          </div>
        </div>

        {/* SOS Emergency Modal for Driver */}
        {isSosModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-slate-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl max-w-md w-full text-slate-100 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-rose-500">
                  <AlertTriangle className="w-6 h-6 animate-pulse" />
                  <h3 className="text-base font-black text-white">Driver SOS Emergency Control</h3>
                </div>
                <button
                  onClick={() => { setIsSosModalOpen(false); setSosSent(false); }}
                  className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sosSent ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
                  <h4 className="text-sm font-bold text-white">Emergency Alert Transmitted!</h4>
                  <p className="text-xs text-slate-300">
                    Fleet Control & Local Highway Patrol notified. Dispatch Manager is calling your phone now.
                  </p>
                  <button
                    onClick={() => { setIsSosModalOpen(false); setSosSent(false); }}
                    className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs cursor-pointer"
                  >
                    Close Emergency Window
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-300">
                    Select emergency issue to immediately dispatch help and alert Fleet Control:
                  </p>

                  <div className="space-y-2">
                    <button
                      onClick={() => setSosSent(true)}
                      className="w-full p-3 rounded-2xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800/60 text-left flex items-center justify-between text-xs font-bold text-rose-200 cursor-pointer transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-rose-400" /> Vehicle Breakdown / Tire Blowout
                      </span>
                      <PhoneCall className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setSosSent(true)}
                      className="w-full p-3 rounded-2xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-800/60 text-left flex items-center justify-between text-xs font-bold text-amber-200 cursor-pointer transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <CloudRain className="w-4 h-4 text-amber-400" /> Severe Weather / Road Flooding
                      </span>
                      <PhoneCall className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setSosSent(true)}
                      className="w-full p-3 rounded-2xl bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-800/60 text-left flex items-center justify-between text-xs font-bold text-indigo-200 cursor-pointer transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-indigo-400" /> Accident / Traffic Stoppage
                      </span>
                      <PhoneCall className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setIsSosModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // ADMIN DASHBOARD VIEW
  // ==========================================
  if (user?.role === 'Admin') {
    return (
      <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold border border-purple-500/20">
                System Admin Command
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Executive Fleet & Revenue Analytics
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              System-wide metrics, driver payrolls, revenue tracking, and global fleet settings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => exportFleetPdfReport(activeVehicles, recentDeliveries)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm border border-slate-700"
            >
              <FileText className="w-4 h-4 text-rose-400" /> Export PDF
            </button>

            <button
              onClick={() => exportFleetExcelReport(activeVehicles, recentDeliveries)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4" /> Export Excel
            </button>
          </div>
        </div>

        {/* Admin Executive KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-xs font-bold">
              <span>Total Fleet Size</span>
              <Truck className="w-4 h-4 text-indigo-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">28 Vehicles</div>
            <div className="text-[10px] text-emerald-500 font-bold">+4 added this month</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-xs font-bold">
              <span>Active Drivers</span>
              <User className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">32 Drivers</div>
            <div className="text-[10px] text-indigo-500 font-bold">98.4% Safety Rating</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-xs font-bold">
              <span>Monthly Revenue</span>
              <DollarSign className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">$184,250</div>
            <div className="text-[10px] text-emerald-500 font-bold">+14.2% MoM growth</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-xs font-bold">
              <span>Operating Savings</span>
              <Zap className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-amber-500 font-mono">$28,400</div>
            <div className="text-[10px] text-slate-400">Via AI Route Routing</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-xs font-bold">
              <span>CO2 Footprint Offset</span>
              <CloudRain className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400 font-mono">4,120 kg</div>
            <div className="text-[10px] text-cyan-500 font-bold">EV Transition Plan</div>
          </div>
        </div>

        {/* AI Insights Cards Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 text-white space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
              <h3 className="text-sm font-extrabold tracking-wide uppercase text-indigo-200">
                AI System Intelligence & Actionable Insights
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
              Updated 2 mins ago
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Fuel & Efficiency
              </span>
              <p className="text-xs text-slate-200 font-medium">
                "Fuel cost increased by 12% this week due to urban congestion corridors."
              </p>
              <span className="text-[10px] text-slate-400">Recommendation: Shift 4 peak routes to night dispatch.</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> Maintenance Alert
              </span>
              <p className="text-xs text-slate-200 font-medium">
                "Vehicle MH-12AB1234 requires brake pad maintenance."
              </p>
              <span className="text-[10px] text-slate-400">IoT sensor detected 82% brake lining wear.</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-cyan-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Smart City Traffic
              </span>
              <p className="text-xs text-slate-200 font-medium">
                "Traffic is expected to be heavy after 5 PM near ORR Interchange."
              </p>
              <span className="text-[10px] text-slate-400 font-sans">AI detour paths pre-calculated.</span>
            </div>
          </div>
        </div>

        {/* Global Fleet Map & Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-500" /> Global Live Map & Route Visualization
            </h3>
            <MapVisualizer vehicles={activeVehicles} height="360px" />
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-indigo-500" /> System Settings & Controls
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enterprise system configuration defaults.
              </p>

              <div className="space-y-3 mt-4">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Auto Route Rerouting</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">Enabled</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">IoT Anomaly Alerts</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">Real-time</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">Google Gemini API</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-bold font-mono">v2.5 Connected</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="/settings"
                className="w-full py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-slate-700"
              >
                <Settings className="w-4 h-4" /> Open Full Settings
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // FLEET MANAGER DASHBOARD VIEW
  // ==========================================
  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Fleet Manager Operations Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time fleet telemetry, delivery dispatches, AI traffic predictions, and driver monitoring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => exportFleetPdfReport(activeVehicles, recentDeliveries)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm border border-slate-700"
          >
            <FileText className="w-4 h-4 text-rose-400" /> Export PDF Report
          </button>

          <button
            onClick={() => exportFleetExcelReport(activeVehicles, recentDeliveries)}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" /> Export Excel Sheet
          </button>

          <a
            href="/fleet"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Truck className="w-4 h-4" /> Dispatch New Delivery
          </a>
        </div>
      </div>

      {/* AI Insights Cards Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 text-white space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h3 className="text-xs font-extrabold tracking-wide uppercase text-indigo-200">
              AI Insights & Fleet Recommendations
            </h3>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
            Live Intelligence
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Fuel Alert
            </span>
            <p className="text-xs text-slate-200">"Fuel cost increased by 12% this week."</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" /> Service Required
            </span>
            <p className="text-xs text-slate-200">"Vehicle MH-12AB1234 requires maintenance."</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-cyan-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Congestion Forecast
            </span>
            <p className="text-xs text-slate-200">"Traffic is expected to be heavy after 5 PM."</p>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Vehicles */}
        <div className="bg-white dark:bg-slate-900/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Fleet Vehicles</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Truck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {metrics?.totalVehicles || 12}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold ml-2">
              ({metrics?.activeVehicles || 8} Active)
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Maintenance: 1 vehicle</span>
            <span className="text-indigo-500 font-semibold">100% Monitored</span>
          </div>
        </div>

        {/* Deliveries in Transit */}
        <div className="bg-white dark:bg-slate-900/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Deliveries in Transit</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <PackageCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {metrics?.todaysDeliveries || 8}
            </span>
            <span className="text-xs text-indigo-500 font-bold ml-2">Active Cargo</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Completed Today: {metrics?.completedDeliveriesToday || 42}</span>
            <span className="text-emerald-500 font-semibold">98.2% On-time</span>
          </div>
        </div>

        {/* Fleet Efficiency */}
        <div className="bg-white dark:bg-slate-900/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Fleet Delivery Rate</span>
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {metrics?.deliverySuccessRate || 94.2}%
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold ml-2">
              +2.4% vs last week
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Avg Fuel Econ: 18.2 km/L</span>
            <span className="text-cyan-500 font-semibold">EV Fleet 40%</span>
          </div>
        </div>

        {/* Delay Predictions */}
        <div className="bg-white dark:bg-slate-900/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">AI Congestion Alerts</span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-amber-500 font-mono">
              {metrics?.trafficAlertsCount || 2}
            </span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-bold ml-2">
              Reroutes Suggested
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Hyderabad ORR: Moderate</span>
            <span className="text-amber-500 font-semibold">View Alerts</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Map & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Fleet Map */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Navigation className="w-5 h-5 text-indigo-500" /> Live Active Fleet Telemetry
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time vehicle GPS positioning, speed, and driver route paths.
              </p>
            </div>
            <span className="px-3 py-1 text-xs font-bold bg-indigo-500/10 text-indigo-500 rounded-full border border-indigo-500/20">
              {activeVehicles.length} Active Drivers
            </span>
          </div>
          <MapVisualizer
            vehicles={activeVehicles}
            height="360px"
          />
        </div>

        {/* Deliveries Weekly Volume Bar Chart */}
        <div className="bg-white dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between shadow-sm">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Weekly Delivery Volume</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Completed vs Delayed Trips</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryTrendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="completed" fill="#6366f1" radius={[6, 6, 0, 0]} name="Completed" />
                <Bar dataKey="delayed" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Delayed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-indigo-500"></span> Completed</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-rose-500"></span> Delayed</span>
          </div>
        </div>
      </div>

      {/* Live Deliveries Queue Table */}
      <div className="bg-white dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-500" /> Live Driver Dispatch Queue
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Monitor active product shipments, driver assignments, and route ETA. Click any row to inspect cargo details.
            </p>
          </div>
          <a
            href="/fleet"
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            Manage Driver Fleet &rarr;
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Tracking ID</th>
                <th className="p-3">Driver Name</th>
                <th className="p-3">Route (Pickup &rarr; Dest)</th>
                <th className="p-3">Product / Cargo</th>
                <th className="p-3">Assigned Vehicle</th>
                <th className="p-3">Priority</th>
                <th className="p-3">ETA</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-900 dark:text-slate-100">
              {recentDeliveries.map((del) => (
                <tr 
                  key={del.id} 
                  onClick={() => setSelectedDelivery(del)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
                >
                  <td className="p-3 font-bold font-mono text-indigo-600 dark:text-indigo-400">{del.trackingId}</td>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{del.driverName || 'Unassigned Driver'}</span>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    {del.pickup} &rarr; {del.destination}
                  </td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">{del.cargoType}</span> ({del.cargoWeight} kg)
                  </td>
                  <td className="p-3 font-mono font-semibold text-slate-600 dark:text-slate-300">
                    {del.vehicleNumber || 'Unassigned'}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        del.priority === 'Urgent'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : del.priority === 'High'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {del.priority}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-300">{del.eta}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        del.status === 'In Transit'
                          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                          : del.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {del.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedDelivery(del); }}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 inline mr-1" /> Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Product Delivery Inspector Modal */}
      {selectedDelivery && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl max-w-xl w-full text-slate-100 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-white">Driver Product Delivery Inspection</h3>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-bold font-mono">
                      {selectedDelivery.trackingId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Dispatch Management Panel • Driver & Cargo Specs</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDelivery(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-indigo-400" /> Assigned Driver
                </div>
                <div>
                  <p className="text-sm font-black text-white">{selectedDelivery.driverName || 'Unassigned Driver'}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Vehicle: <strong className="text-indigo-400 font-mono">{selectedDelivery.vehicleNumber || 'Unassigned'}</strong></p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-cyan-400" /> Product Cargo Details
                </div>
                <div>
                  <p className="text-sm font-black text-white">{selectedDelivery.cargoType}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Payload Weight: <strong className="text-slate-200">{selectedDelivery.cargoWeight} kg</strong></p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400" /> Delivery Route Telemetry
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Pickup Origin</span>
                  <p className="font-bold text-white mt-0.5">{selectedDelivery.pickup}</p>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Destination Hub</span>
                  <p className="font-bold text-white mt-0.5">{selectedDelivery.destination}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">Estimated Time of Arrival (ETA):</span>
                <span className="text-indigo-300 font-mono font-bold">{selectedDelivery.eta}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" /> Fleet Manager Live Dispatch Status Controls
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Pending', 'In Transit', 'Delivered', 'Delayed', 'Cancelled'] as Delivery['status'][]).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateStatus(selectedDelivery.id, st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDelivery.status === st
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500">Dispatch Logged</span>
              <button
                onClick={() => setSelectedDelivery(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
