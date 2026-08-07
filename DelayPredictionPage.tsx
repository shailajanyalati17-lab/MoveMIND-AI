import React, { useState } from 'react';
import { aiService } from '../services/api';
import { DelayPredictionResult } from '../types';
import { Clock, Sparkles, AlertCircle, ShieldCheck, CheckCircle2, ArrowUpRight, CloudRain } from 'lucide-react';

export const DelayPredictionPage: React.FC = () => {
  const [pickup, setPickup] = useState('Patancheru Industrial Depot, Hyderabad');
  const [destination, setDestination] = useState('Secunderabad Goods Yard, Hyderabad');
  const [vehicle, setVehicle] = useState('MM-TRK-901');
  const [distanceKm, setDistanceKm] = useState(62);
  const [weatherCondition, setWeatherCondition] = useState('Moderate Rain & Fog');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DelayPredictionResult | null>(null);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await aiService.predictDelay({
        pickup,
        destination,
        vehicle,
        distanceKm: Number(distanceKm),
        weatherCondition
      });
      setResult(res);
    } catch (err) {
      console.error('Delay prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-7 h-7 text-indigo-500" /> Delivery Delay Predictor
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Machine Learning confidence engine forecasting potential shipment delays, root cause bottlenecks, and recommended operational mitigations.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm max-w-2xl space-y-4">
        <form onSubmit={handlePredict} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Pickup Origin
              </label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Destination Hub
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Vehicle ID
              </label>
              <input
                type="text"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Distance (km)
              </label>
              <input
                type="number"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                min={1}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Weather Condition
              </label>
              <select
                value={weatherCondition}
                onChange={(e) => setWeatherCondition(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Clear & Dry">Clear & Dry</option>
                <option value="Moderate Rain & Fog">Moderate Rain & Fog</option>
                <option value="Heavy Rainstorm">Heavy Rainstorm</option>
                <option value="Severe Heatwave">Severe Heatwave</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 transition-all hover:scale-[1.01] disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Calculating Delay Probability...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" /> Predict Delay Probability
              </>
            )}
          </button>
        </form>
      </div>

      {/* Results */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Main Delay Gauge */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Delay Risk Assessment</span>

            <div className="py-2">
              <div className="text-5xl font-black text-slate-900 dark:text-white">
                {result.delayProbability}%
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Probability of Delivery Disruption</p>
            </div>

            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-between">
              <span>Projected ETA</span>
              <span className="text-sm font-extrabold">{result.eta}</span>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center justify-between">
              <span>AI Model Confidence</span>
              <span className="text-sm font-extrabold">{result.confidenceScore}%</span>
            </div>
          </div>

          {/* Cause Analysis */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500" /> Delay Root Cause Diagnosis
            </h3>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {result.delayReason}
              </p>
              <div className="text-[11px] text-cyan-600 dark:text-cyan-400 flex items-center gap-1 font-semibold pt-2 border-t border-slate-200 dark:border-slate-700">
                <CloudRain className="w-3.5 h-3.5" /> Environmental Factor: {result.weatherCondition}
              </div>
            </div>
          </div>

          {/* Actionable Mitigations */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Recommended Actionable Mitigations
            </h3>

            <div className="space-y-2">
              {result.mitigationTips.map((tip, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
