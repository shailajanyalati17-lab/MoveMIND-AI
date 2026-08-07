import React, { useState, useEffect } from 'react';
import { aiService } from '../services/api';
import { FleetOptimizationResult } from '../types';
import { Zap, Sparkles, RefreshCw, AlertTriangle, ShieldCheck, UserCheck, Wrench, Fuel } from 'lucide-react';

export const FleetOptimizationPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<FleetOptimizationResult | null>(null);

  const runFleetOptimization = async () => {
    setLoading(true);
    try {
      const data = await aiService.optimizeFleet();
      setResult(data);
    } catch (err) {
      console.error('Fleet optimization error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runFleetOptimization();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-500">Gemini AI is analyzing fleet telematics & shift logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-7 h-7 text-indigo-500" /> AI Fleet Optimization
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Automated fleet re-allocation, driver shift matching, fuel conservation tactics, and predictive maintenance schedule.
          </p>
        </div>

        <button
          onClick={runFleetOptimization}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <RefreshCw className="w-4 h-4" /> Re-run AI Fleet Analysis
        </button>
      </div>

      {result && (
        <div className="space-y-8">
          {/* Top Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 border border-indigo-700/50 text-white shadow-xl flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-cyan-400/20 text-cyan-300">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">AI Optimization Yield</span>
              <h3 className="text-xl font-extrabold tracking-tight mt-0.5">{result.overallEfficiencyBoost}</h3>
              <p className="text-xs text-indigo-200 mt-1">Based on current vehicle battery levels, payload capacities, and real-time traffic speeds.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vehicle Reassignments */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-500" /> Vehicle Task Reassignments
              </h3>

              <div className="space-y-3">
                {result.vehicleReassignments.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">{item.vehicleNumber}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        Suggested Task
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{item.suggestedTask}</p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{item.reasoning}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fuel Saving Tips */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Fuel className="w-4 h-4 text-emerald-500" /> Fuel & Power Saving Directives
              </h3>

              <div className="space-y-2.5">
                {result.fuelSavingTips.map((tip, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/50 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Driver Allocations */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-cyan-500" /> Driver Shift & Route Allocations
              </h3>

              <div className="space-y-3">
                {result.driverAllocations.map((d, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{d.driverName}</span>
                      <span className="text-[11px] text-slate-500">{d.routeAssigned}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                      {d.efficiencyRating}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Predictive Maintenance Reminders */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-rose-500" /> Predictive Maintenance Alerts
              </h3>

              <div className="space-y-3">
                {result.maintenanceReminders.map((m, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <span className="font-bold text-slate-900 dark:text-white block">{m.vehicleNumber}</span>
                      <span className="text-[11px] text-slate-500">{m.issue}</span>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        m.urgency === 'High'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {m.urgency} Urgency
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
