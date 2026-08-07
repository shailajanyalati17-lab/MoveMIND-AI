import React, { useState } from 'react';
import { aiService } from '../services/api';
import { FuelCalculationResult } from '../types';
import { Fuel, Sparkles, IndianRupee, TrendingDown, Leaf, ArrowRight, Calculator } from 'lucide-react';

export const FuelCalculatorPage: React.FC = () => {
  const [fuelPrice, setFuelPrice] = useState(96.50);
  const [distanceKm, setDistanceKm] = useState(140);
  const [mileage, setMileage] = useState(12);
  const [fuelType, setFuelType] = useState('Diesel');
  const [fleetSize, setFleetSize] = useState(5);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FuelCalculationResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await aiService.calculateFuel({
        fuelPrice: Number(fuelPrice),
        distanceKm: Number(distanceKm),
        mileage: Number(mileage),
        fuelType,
        fleetSize: Number(fleetSize)
      });
      setResult(res);
    } catch (err) {
      console.error('Fuel calculation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Fuel className="w-7 h-7 text-emerald-500" /> Fuel Cost & Savings Calculator
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Calculate trip costs, evaluate eco-routing versus high-speed routing, and model monthly fleet savings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-indigo-500" /> Trip Parameters
          </h3>

          <form onSubmit={handleCalculate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Fuel / Power Price (₹ per Liter or kWh)
              </label>
              <input
                type="number"
                step="0.01"
                value={fuelPrice}
                onChange={(e) => setFuelPrice(Number(e.target.value))}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Trip Distance (km)
              </label>
              <input
                type="number"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Fuel Type
                </label>
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white"
                >
                  <option value="Diesel">Diesel</option>
                  <option value="EV Power">EV Power</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Hydrogen">Hydrogen</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Mileage (km/unit)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={mileage}
                  onChange={(e) => setMileage(Number(e.target.value))}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Active Fleet Vehicles on Route
              </label>
              <input
                type="number"
                value={fleetSize}
                onChange={(e) => setFleetSize(Number(e.target.value))}
                min={1}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Computing Fuel Analytics...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" /> Calculate Fuel & Savings
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        {result && (
          <div className="lg:col-span-2 space-y-6 animate-fadeIn">
            {/* Top Stat Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Total Trip Fuel Cost</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white">₹{result.totalFuelCost.toLocaleString('en-IN')}</span>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">Cheapest Eco Route</span>
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">₹{result.cheapestRouteCost.toLocaleString('en-IN')}</span>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center space-y-1">
                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase">Monthly Savings</span>
                <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">₹{result.monthlySavings.toLocaleString('en-IN')}</span>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-cyan-500 font-bold uppercase">CO2 Emissions</span>
                <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">{result.carbonFootprintKg} kg</span>
              </div>
            </div>

            {/* AI Recommendation Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 border border-emerald-700/50 text-white shadow-xl space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" /> MoveMind Fuel Strategy Insight
              </div>
              <p className="text-xs md:text-sm text-emerald-100 leading-relaxed">
                {result.recommendation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
