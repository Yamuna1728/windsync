import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import { BarChart3, TrendingUp, Leaf, IndianRupee, Zap, Wind } from 'lucide-react';
import { generateOneYearEnergyLogs } from '../data/mockData';

export const AnalyticsPage: React.FC = () => {
  const [logs] = useState(() => generateOneYearEnergyLogs());
  const [range, setRange] = useState<'30' | '90' | '365'>('30');

  const sliceCount = Number(range);
  const dataSlice = logs.slice(logs.length - sliceCount);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              1-Year Energy & Yield Analytics
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical generation trends, tariff cost savings in ₹, CO2 offset, and grid displacement metrics
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {(['30', '90', '365'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                range === r
                  ? 'bg-white dark:bg-slate-700 text-[#0A84FF] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {r === '30' ? 'Last 30 Days' : r === '90' ? 'Last Quarter' : 'Full 1-Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Chart 1: Generation Breakdown */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Zap className="w-4 h-4 text-[#0A84FF]" />
          <span>Wind VAWT vs Solar PV Daily Generation (kWh)</span>
        </h3>
        
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataSlice}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="windGenKwh" name="Tulip Wind (kWh)" fill="#0A84FF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="solarGenKwh" name="Solar PV (kWh)" fill="#FFD54F" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recharts Chart 2: Cost Savings in Rupees */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <IndianRupee className="w-4 h-4 text-emerald-500" />
          <span>Daily Tariff Financial Savings (₹ INR)</span>
        </h3>
        
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataSlice}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="savingsInr" name="Savings (₹)" stroke="#00C896" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
