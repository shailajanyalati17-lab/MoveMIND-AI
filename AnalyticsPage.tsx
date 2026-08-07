import React from 'react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { BarChart3, Download, TrendingUp, Fuel, Leaf, Truck } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const monthlyDeliveries = [
    { month: 'Jan', deliveries: 1240, successRate: 98.2 },
    { month: 'Feb', deliveries: 1380, successRate: 97.9 },
    { month: 'Mar', deliveries: 1520, successRate: 98.5 },
    { month: 'Apr', deliveries: 1490, successRate: 98.1 },
    { month: 'May', deliveries: 1680, successRate: 98.8 },
    { month: 'Jun', deliveries: 1820, successRate: 99.1 },
    { month: 'Jul', deliveries: 1950, successRate: 98.7 },
  ];

  const fuelConsumptionTrend = [
    { week: 'Wk 1', liters: 1420, costUsd: 1980 },
    { week: 'Wk 2', liters: 1380, costUsd: 1890 },
    { week: 'Wk 3', liters: 1290, costUsd: 1750 },
    { week: 'Wk 4', liters: 1210, costUsd: 1620 },
  ];

  const fleetUtilizationData = [
    { name: 'In Transit', value: 68, color: '#6366f1' },
    { name: 'Available', value: 22, color: '#10b981' },
    { name: 'Maintenance', value: 6, color: '#f43f5e' },
    { name: 'Idle', value: 4, color: '#f59e0b' },
  ];

  const carbonSavedTrend = [
    { month: 'Jan', savedKg: 420 },
    { month: 'Feb', savedKg: 580 },
    { month: 'Mar', savedKg: 740 },
    { month: 'Apr', savedKg: 910 },
    { month: 'May', savedKg: 1150 },
    { month: 'Jun', savedKg: 1420 },
  ];

  const handleExportCSV = () => {
    const csvRows = [
      ['Month', 'Deliveries', 'Success Rate %'],
      ...monthlyDeliveries.map((m) => [m.month, m.deliveries, m.successRate])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'MoveMind_AI_Logistics_Analytics_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-indigo-500" /> Fleet Analytics & Performance Intelligence
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical logistics throughput, fuel efficiency curves, delay trends, and carbon reduction metrics.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Download className="w-4 h-4" /> Export Analytics CSV
        </button>
      </div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Deliveries Bar Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Monthly Delivery Volume</h3>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">+12.4% MoM</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyDeliveries}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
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
                <Bar dataKey="deliveries" fill="#6366f1" radius={[6, 6, 0, 0]} name="Deliveries" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fuel Consumption Trend Line Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Fuel Consumption Trend</h3>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">-14.8% Usage Reduction</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fuelConsumptionTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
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
                <Line type="monotone" dataKey="liters" stroke="#10b981" strokeWidth={3} name="Liters" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Carbon Reduction Area Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cumulative Carbon Savings (kg CO2)</h3>
            <span className="text-xs font-extrabold text-cyan-600 dark:text-cyan-400">1,420 kg Saved</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={carbonSavedTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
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
                <Area type="monotone" dataKey="savedKg" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} name="CO2 Saved (kg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fleet Utilization Pie Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Fleet Utilization Distribution</h3>
            <span className="text-xs font-bold text-slate-400">Active State</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetUtilizationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {fleetUtilizationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 text-xs text-slate-500 flex-wrap">
            {fleetUtilizationData.map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name} ({item.value}%)
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
