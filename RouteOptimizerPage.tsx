import React, { useState } from 'react';
import { aiService } from '../services/api';
import { RouteOptimizationResult } from '../types';
import { MapVisualizer } from '../components/MapVisualizer';
import { 
  Navigation, 
  Sparkles, 
  Clock, 
  Fuel, 
  Leaf, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Layers 
} from 'lucide-react';

export const RouteOptimizerPage: React.FC = () => {
  const [source, setSource] = useState('RGIA Shamshabad Air Cargo, Hyderabad');
  const [destination, setDestination] = useState('HITEC City Tech Park, Hyderabad');
  const [vehicleType, setVehicleType] = useState('EV Truck (18T)');
  const [priority, setPriority] = useState('High');
  const [cargoWeight, setCargoWeight] = useState(8500);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RouteOptimizationResult | null>(null);

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await aiService.optimizeRoute({
        source,
        destination,
        vehicleType,
        priority,
        cargoWeight: Number(cargoWeight)
      });
      setResult(res);
    } catch (err) {
      console.error('Route optimization error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Navigation className="w-7 h-7 text-indigo-500" /> AI Route Optimizer
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Powered by Gemini AI to synthesize real-time traffic, elevation gradients, cargo weight, and weather impact.
          </p>
        </div>
      </div>

      {/* Input Form & Map Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-500" /> Dispatch Route Parameters
          </h3>

          <form onSubmit={handleOptimize} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Source Location
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. RGIA Shamshabad Air Cargo"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Destination Location
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. HITEC City Tech Park"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Vehicle Type
                </label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="EV Truck (18T)">EV Truck (18T)</option>
                  <option value="Diesel Heavy Semi">Diesel Heavy Semi</option>
                  <option value="Hybrid Cargo Van">Hybrid Cargo Van</option>
                  <option value="Hydrogen Transport">Hydrogen Transport</option>
                  <option value="Scooter Courier">Scooter Courier</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Delivery Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent / Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Cargo Weight (kg)
              </label>
              <input
                type="number"
                value={cargoWeight}
                onChange={(e) => setCargoWeight(Number(e.target.value))}
                min={1}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Calculating Optimal Route with Gemini...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" /> Calculate AI Route
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Route Map */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Route Waypoints & Geometry</h3>
            <span className="text-xs text-slate-400 font-medium">
              {result ? `${result.bestRoute.distanceKm} km total corridor` : 'Enter parameters & run optimization'}
            </span>
          </div>

          <MapVisualizer
            waypoints={result?.bestRoute.waypoints || [
              { name: source, lat: 17.2403, lng: 78.4294 },
              { name: destination, lat: 17.4435, lng: 78.3772 }
            ]}
            height="380px"
          />
        </div>
      </div>

      {/* AI Optimization Results Display */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* AI Reasoning Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-700/50 text-indigo-100 flex items-start gap-4">
            <Sparkles className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                Gemini AI Optimization Analysis
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Safety Score {result.safetyScore}/100
                </span>
              </h4>
              <p className="text-xs leading-relaxed text-indigo-200">{result.aiExplanation}</p>
              <p className="text-[11px] text-cyan-300 font-medium mt-2 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Weather Advisory: {result.weatherImpactNotes}
              </p>
            </div>
          </div>

          {/* Cards Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Best Route Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-indigo-500 shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                Recommended
              </div>

              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                {result.bestRoute.routeName}
              </div>

              <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Distance</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{result.bestRoute.distanceKm} km</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Duration</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{result.bestRoute.estimatedMinutes} min</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Fuel Cost</span>
                  <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">₹{result.bestRoute.fuelCostUsd}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">CO2 Impact</span>
                  <span className="text-sm font-black text-cyan-600 dark:text-cyan-400">{result.bestRoute.carbonEmissionsKg} kg</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Route Highlights:</span>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {result.bestRoute.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-indigo-500" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Alternative Route Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-bold text-sm">
                <Leaf className="w-5 h-5 text-emerald-500" />
                {result.alternativeRoute.routeName}
              </div>

              <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Distance</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{result.alternativeRoute.distanceKm} km</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Duration</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{result.alternativeRoute.estimatedMinutes} min</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">Fuel Cost</span>
                  <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">₹{result.alternativeRoute.fuelCostUsd}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-medium">CO2 Impact</span>
                  <span className="text-sm font-black text-cyan-600 dark:text-cyan-400">{result.alternativeRoute.carbonEmissionsKg} kg</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Alternative Features:</span>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {result.alternativeRoute.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
