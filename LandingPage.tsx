import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  BrainCircuit, ShieldCheck, Zap, Truck, Navigation, Activity, ArrowRight, CheckCircle2, 
  MapPin, MessageSquare, ChevronDown, Star, Sparkles, BarChart3, Globe, BatteryCharging, 
  Layers, Users, Phone, Mail, Award, Lock, Cpu
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', company: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', company: '', message: '' });
    }, 4000);
  };

  const faqs = [
    {
      q: 'How does MoveMind AI optimize fleet routes in real time?',
      a: 'MoveMind AI integrates live Smart City traffic data, weather telemetry, IoT vehicle health metrics, and historical congestion patterns using Google Gemini models to dynamically recalculate the lowest-fuel, lowest-emission paths.'
    },
    {
      q: 'Does MoveMind AI support Electric Vehicles (EVs) and charging routing?',
      a: 'Yes! MoveMind AI provides complete EV support including state-of-charge tracking, battery degradation forecasts, and automatic route insertion for optimal high-speed charging stations.'
    },
    {
      q: 'Can drivers use hands-free voice commands while driving?',
      a: 'Absolutely. The MoveMind AI Voice Copilot allows drivers to query traffic conditions, request route adjustments, report vehicle issues, and receive turn-by-turn guidance strictly via voice.'
    },
    {
      q: 'What report formats can be exported for fleet audits?',
      a: 'MoveMind AI generates instant downloadable PDF & Excel reports covering weekly/monthly fuel trends, carbon offset metrics, driver safety scores, and maintenance history.'
    },
    {
      q: 'Is multi-language support available for global logistics teams?',
      a: 'Yes, the interface supports 7 major global languages including English, Spanish, French, German, Hindi, Chinese, and Japanese with instant context switching.'
    }
  ];

  const testimonials = [
    {
      quote: "MoveMind AI reduced our monthly diesel expenditure by 18.4% across 140 long-haul trucks within the first 60 days.",
      author: "Vikram Malhotra",
      title: "VP of Logistics, Apex Transports",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram"
    },
    {
      quote: "The predictive maintenance IoT warnings caught a failing transmission on two refrigerated trucks before catastrophic failure.",
      author: "Elena Rostova",
      title: "Fleet Operations Lead, EuroFreight Ltd",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
    },
    {
      quote: "The hands-free Voice Copilot transformed safety for our drivers. Zero distraction while keeping dispatch updated in real-time.",
      author: "Marcus Vance",
      title: "Safety & Compliance Director, CrossCountry Freight",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Top Floating Glass Navigation Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <BrainCircuit className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="font-black text-lg text-white tracking-tight">MoveMind <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">AI</span></span>
            <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold border border-indigo-500/30">v2.5 Enterprise</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
          <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
          <a href="#testimonials" className="hover:text-cyan-400 transition-colors">Testimonials</a>
          <a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors border border-slate-700"
          >
            Sign In
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] flex items-center gap-1.5"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-4 lg:px-8 max-w-7xl mx-auto text-center space-y-8 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[250px] bg-cyan-500/15 blur-[100px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-bold shadow-xl animate-fadeIn">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
          <span>Next-Gen Autonomous Logistics & Fleet Intelligence</span>
          <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full">AI Driven</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Intelligent Fleet Command with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">
            Real-Time GPS & IoT Telemetry
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
          MoveMind AI orchestrates real-time vehicle tracking, predictive maintenance alerts, EV charging optimizations, and Smart City traffic data into a unified, high-performance command center.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-black text-sm shadow-xl shadow-indigo-600/40 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>Launch Live Operations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Platform Features</span>
            <ChevronDown className="w-4 h-4 text-cyan-400" />
          </a>
        </div>

        {/* Feature Cards Showcase Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-5xl mx-auto text-left">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
            <Activity className="w-6 h-6 text-indigo-400 mb-2" />
            <div className="text-2xl font-black text-white">99.4%</div>
            <div className="text-xs text-slate-400">On-Time Dispatch Accuracy</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
            <Zap className="w-6 h-6 text-emerald-400 mb-2" />
            <div className="text-2xl font-black text-white">-22.5%</div>
            <div className="text-xs text-slate-400">Fuel & Energy Expenditure</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
            <BatteryCharging className="w-6 h-6 text-cyan-400 mb-2" />
            <div className="text-2xl font-black text-white">450+</div>
            <div className="text-xs text-slate-400">EV Smart Chargers Integrated</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
            <ShieldCheck className="w-6 h-6 text-purple-400 mb-2" />
            <div className="text-2xl font-black text-white">0.02s</div>
            <div className="text-xs text-slate-400">IoT Anomaly Detection Latency</div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="py-20 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Architected for Modern Fleet Mobility</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Combining machine learning, live telemetry, and smart city infrastructure into an operational advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Real-Time GPS Tracking</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sub-second vehicle telemetry, speed monitoring, delay warnings, and live interactive Leaflet maps with vector overlays.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">IoT & Predictive Maintenance</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Continuous monitoring of tire pressure, brake wear, oil temp, and battery cell health to detect failure days before occurrence.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BatteryCharging className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">EV Support & Charger Routing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dynamic state-of-charge calculation, kilowatt-hour cost estimators, and high-speed EV charging stop recommendations.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Smart City & Weather Grid</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Live municipal traffic signal sync, urban congestion indexes, and localized micro-climate storm risk mitigation.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/20 text-amber-400 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Advanced Analytics & PDF/Excel</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Export comprehensive PDF executive briefs, Excel raw telemetry sheets, driver safety scores, and carbon offset statistics.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 transition-all group space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-600/20 text-rose-400 border border-rose-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Hands-Free Voice Copilot</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Driver voice speech synthesis and speech recognition for route changes, emergency alerts, and audio status reports.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80 bg-slate-900/30 rounded-3xl my-8">
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How MoveMind AI Operates</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-indigo-600 text-white font-black text-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/30">
              1
            </div>
            <h3 className="text-lg font-bold text-white">Ingest IoT & GPS Data</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Vehicles automatically stream engine diagnostics, location coordinates, fuel/battery state, and driver hours.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-cyan-600 text-white font-black text-2xl flex items-center justify-center mx-auto shadow-lg shadow-cyan-600/30">
              2
            </div>
            <h3 className="text-lg font-bold text-white">AI Real-Time Optimization</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Gemini models evaluate live traffic, weather disruptions, and driver safety ratings to synthesize optimal routes.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-emerald-600 text-white font-black text-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
              3
            </div>
            <h3 className="text-lg font-bold text-white">Dispatch & Exec Reports</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Instant notification updates sent to drivers via Voice Copilot or SMS, with automated PDF/Excel summaries generated.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center space-y-3 mb-16">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
            Industry Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Trusted by Fleet Directors Worldwide</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
                <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700" />
                <div>
                  <div className="text-xs font-bold text-white">{t.author}</div>
                  <div className="text-[11px] text-slate-400">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20 px-4 lg:px-8 max-w-4xl mx-auto border-t border-slate-800/80">
        <div className="text-center space-y-3 mb-12">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-bold text-xs sm:text-sm text-white flex items-center justify-between hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4 lg:px-8 max-w-4xl mx-auto border-t border-slate-800/80">
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold text-white">Contact Our Enterprise Fleet Engineers</h2>
            <p className="text-xs text-slate-400">Request a custom API demo or inquire about enterprise fleet deployment</p>
          </div>

          {formSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-center space-y-2 animate-fadeIn">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="font-bold text-sm">Message Transmitted Successfully</h3>
              <p className="text-xs text-emerald-400/80">An operations specialist will contact you at your email shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Marcus Vance"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="marcus@fleettech.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Company / Fleet Size</label>
                <input
                  type="text"
                  value={contactForm.company}
                  onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                  placeholder="e.g. Apex Logistics (50 Vehicles)"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Inquiry Details</label>
                <textarea
                  rows={3}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Describe your fleet optimization needs or integration requirements..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10 px-4 lg:px-8 text-center text-xs text-slate-500 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <BrainCircuit className="w-5 h-5 text-indigo-400" />
          <span className="font-bold text-slate-300">MoveMind AI Enterprise Mobility</span>
        </div>
        <p>© 2026 MoveMind AI. All rights reserved. Powered by Google Gemini Fleet Intelligence.</p>
      </footer>
    </div>
  );
};
