import React, { useState } from 'react';
import { BookOpen, X, Terminal, Cpu, Server, Layers, ShieldCheck, Download, Code, CheckCircle2 } from 'lucide-react';

interface DocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentationModal: React.FC<DocumentationModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'api' | 'install' | 'architecture'>('overview');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto text-left">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shrink-0 shadow-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              MoveMind AI System Documentation & API Guide
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold border border-indigo-500/30">
                v2.5 Hackathon Docs
              </span>
            </h2>
            <p className="text-xs text-slate-400">Architecture, API Reference, Setup & Deployment Specifications</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Overview & Features
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'api'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            API Endpoints
          </button>
          <button
            onClick={() => setActiveTab('install')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'install'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Installation & Deployment
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'architecture'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Architecture Diagram
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Executive Platform Summary
            </h3>
            <p className="leading-relaxed">
              MoveMind AI is an enterprise fleet intelligence and autonomous dispatch system built on Node.js, Express, React, Tailwind CSS, and Google Gemini 2.5 AI models. It addresses urban congestion, fuel wastage, driver safety, and IoT maintenance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                <span className="font-bold text-indigo-400">⚡ Real-time GPS & Map Overlays</span>
                <p className="text-[11px] text-slate-400">Interactive Leaflet maps with live vehicle status, traffic heatmaps, and route polyline visualizers.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                <span className="font-bold text-cyan-400">🔋 EV & Charging Station Routing</span>
                <p className="text-[11px] text-slate-400">Calculates battery degradation, state-of-charge, and inserts optimal charging station waypoints.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                <span className="font-bold text-purple-400">🎙️ Hands-free Voice Copilot</span>
                <p className="text-[11px] text-slate-400">Web Speech recognition and speech synthesis allowing drivers hands-free audio command execution.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                <span className="font-bold text-amber-400">📊 PDF & Excel Executive Reports</span>
                <p className="text-[11px] text-slate-400">Export audited PDF briefs and raw XLSX spreadsheets covering fuel trends and carbon offsets.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="space-y-4 text-xs text-slate-300 font-mono">
            <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" /> RESTful API Endpoint Reference
            </h3>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">POST</span>
                  <span className="text-white font-bold">/api/auth/send-otp</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">Sends a 6-digit SMS verification code to specified mobile phone number.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">POST</span>
                  <span className="text-white font-bold">/api/auth/google</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">Authenticates or provisions user profile via Google OAuth token.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-[10px] font-bold">GET</span>
                  <span className="text-white font-bold">/api/vehicles</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">Fetches all fleet vehicle records, GPS coordinates, fuel level, and IoT maintenance flags.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">POST</span>
                  <span className="text-white font-bold">/api/ai/chat</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans">Server-side proxy calling Google Gemini API securely with fleet telemetry context.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'install' && (
          <div className="space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" /> Local Setup & Cloud Run Container Deployment
            </h3>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-indigo-300 space-y-2">
              <p># 1. Clone repository & install npm dependencies</p>
              <p className="text-white">npm install</p>
              <p># 2. Configure environment variables in .env</p>
              <p className="text-white">GEMINI_API_KEY=your_gemini_key_here</p>
              <p className="text-white">JWT_SECRET=your_jwt_secret_key</p>
              <p># 3. Launch full-stack Express + Vite dev server</p>
              <p className="text-white">npm run dev</p>
              <p># 4. Production build & container launch</p>
              <p className="text-white">npm run build && npm start</p>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" /> MoveMind AI System Architecture
            </h3>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-center">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="p-3 rounded-xl bg-indigo-900/60 border border-indigo-700 text-indigo-200 w-full md:w-1/4">
                  <div className="font-bold text-white text-xs">React 19 SPA</div>
                  <div className="text-[10px] text-indigo-300">Tailwind + Leaflet + Voice</div>
                </div>
                <div className="text-slate-500 font-bold text-sm">➔ HTTP / WS ➔</div>
                <div className="p-3 rounded-xl bg-cyan-900/60 border border-cyan-700 text-cyan-200 w-full md:w-1/4">
                  <div className="font-bold text-white text-xs">Express Node Server</div>
                  <div className="text-[10px] text-cyan-300">JWT Auth + Telemetry DB</div>
                </div>
                <div className="text-slate-500 font-bold text-sm">➔ REST ➔</div>
                <div className="p-3 rounded-xl bg-emerald-900/60 border border-emerald-700 text-emerald-200 w-full md:w-1/4">
                  <div className="font-bold text-white text-xs">Google Gemini AI</div>
                  <div className="text-[10px] text-emerald-300">@google/genai SDK</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
