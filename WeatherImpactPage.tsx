import React from 'react';
import { CloudRain, Sun, Wind, Eye, AlertTriangle, ShieldCheck, Thermometer } from 'lucide-react';

export const WeatherImpactPage: React.FC = () => {
  const weatherAdvisories = [
    {
      id: 'w-1',
      title: 'Monsoon Rain & Asphalt Slickness',
      region: 'Hyderabad Metro Area & Outer Ring Road (ORR)',
      severity: 'Moderate Warning',
      temp: '26°C',
      rainProb: '85%',
      impact: 'Hydroplaning risk elevated on PVNR Expressway & ORR South. Extended braking distance by +15%. Speed cap recommended at 65 km/h.',
      aiStrategy: 'Enable Wet Asphalt Traction Mode. Instruct drivers to maintain 4-second trailing distance.'
    },
    {
      id: 'w-2',
      title: 'Early Morning Fog & Low Visibility',
      region: 'Shamshabad Airport Road & Patancheru Industrial Belt',
      severity: 'Critical Alert',
      temp: '21°C',
      rainProb: '40%',
      impact: 'Visibility restricted to under 150 meters between 04:00 and 08:30 IST. High incident risk for heavy trailers.',
      aiStrategy: 'Reroute heavy multi-axle freight via Nehru Outer Ring Road toll gates.'
    },
    {
      id: 'w-3',
      title: 'High Thermal Heatwave Advisory',
      region: 'Secunderabad & Cherlapally Freight Corridor',
      severity: 'Cautionary',
      temp: '39°C',
      rainProb: '0%',
      impact: 'High ambient temperature accelerates EV battery thermal stress and increases tire pressure by 4 PSI.',
      aiStrategy: 'Schedule fast charging strictly during early morning shade windows or climate-controlled depots.'
    }
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <CloudRain className="w-7 h-7 text-cyan-500" /> Weather & Environmental Impact Radar
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Real-time weather monitoring for transport corridors, safety braking adjustments, and cargo climate safeguards.
        </p>
      </div>

      {/* Advisory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {weatherAdvisories.map((w) => (
          <div
            key={w.id}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    w.severity === 'Critical Alert'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      : w.severity === 'Moderate Warning'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                  }`}
                >
                  {w.severity}
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-rose-500" /> {w.temp}
                </span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{w.title}</h3>
                <span className="text-xs text-slate-400 block mt-0.5">{w.region}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white block">Travel & Vehicle Impact:</span>
                <p className="leading-relaxed">{w.impact}</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800 text-xs text-cyan-800 dark:text-cyan-200 space-y-1">
              <span className="font-bold flex items-center gap-1 text-cyan-900 dark:text-cyan-300">
                <ShieldCheck className="w-4 h-4 text-cyan-500" /> AI Safety Directive:
              </span>
              <p className="leading-relaxed">{w.aiStrategy}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
