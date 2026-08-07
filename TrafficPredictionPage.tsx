import React, { useState } from 'react';
import { aiService } from '../services/api';
import { TrafficPredictionResult } from '../types';
import { TrafficCone, Sparkles, AlertTriangle, ShieldAlert, Clock, ArrowRight, Activity } from 'lucide-react';

export const TrafficPredictionPage: React.FC = () => {
  const [city, setCity] = useState('Hyderabad Metro Region');
  const [route, setRoute] = useState('Outer Ring Road (ORR) & Gachibowli Stretch');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrafficPredictionResult | null>(null);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await aiService.predictTraffic({ city, route });
      setResult(res);
    } catch (err) {
      console.error('Traffic prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <TrafficCone className="w-7 h-7 text-amber-500" /> Traffic Congestion Prediction
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Predictive spatial-temporal AI model forecasting bottleneck probabilities, peak congestion hours, and optimal departure windows.
        </p>
      </div>

      {/* Form */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm max-w-2xl space-y-4">
        <form onSubmit={handlePredict} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Target City / Metropolitan Region
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="e.g. Hyderabad Metro Region"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Logistics Route / Arterial Corridor
              </label>
              <input
                type="text"
                value={route}
                onChange={(e) => setRoute(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="e.g. I-80 Corridor"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.01] disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                Analyzing Real-time Congestion Vectors...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Forecast Route Traffic
              </>
            )}
          </button>
        </form>
      </div>

      {/* Result Cards */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Main Traffic Meter & Percentage */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Congestion Level</span>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {result.trafficLevel} Traffic
                </span>
              </div>

              <div className="mt-4 text-center space-y-2">
                <div className="text-5xl font-black text-slate-900 dark:text-white">
                  {result.trafficPercentage}%
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Road Network Capacity Utilization</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden mt-4">
                <div
                  className={`h-full transition-all duration-1000 ${
                    result.trafficPercentage > 70
                      ? 'bg-rose-500'
                      : result.trafficPercentage > 40
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${result.trafficPercentage}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500" /> Bottleneck Risk Score
              </span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">{result.riskScore}/100</span>
            </div>
          </div>

          {/* Timing & Peak Hours */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" /> Time Window Advisory
            </h3>

            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1">
              <span className="text-[10px] font-bold uppercase text-indigo-500 tracking-wider">Suggested Departure Window</span>
              <p className="text-sm font-extrabold text-indigo-900 dark:text-indigo-200">{result.suggestedTime}</p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Peak Congestion Hours:</span>
              <div className="space-y-1.5">
                {result.peakCongestionHours.map((hour, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                    <span>{hour}</span>
                    <span className="text-[10px] text-rose-500 font-bold">Severe Delay Risk</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Notes & Alternative Corridors */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500" /> Gemini Spatial Diagnosis
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              {result.aiNotes}
            </p>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Bypass Corridors:</span>
              <div className="space-y-2">
                {result.alternativeCorridors.map((corridor, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 font-medium flex items-center justify-between">
                    <span>{corridor}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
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
