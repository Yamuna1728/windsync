import React from 'react';
import { Wind, Gauge, Sparkles, Activity, ShieldCheck, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TulipDigitalTwin } from '../components/digitaltwin/TulipDigitalTwin';

export const TurbinePage: React.FC = () => {
  const { ioTLive, selectedPlant } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2">
          <Wind className="w-5 h-5 text-[#0A84FF] animate-spin" style={{ animationDuration: '4s' }} />
          <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-500/20 text-blue-300">
            Omnidirectional VAWT System
          </span>
        </div>
        <h1 className="text-2xl font-black tracking-tight">
          Tulip Vertical Axis Wind Turbine (VAWT) Management
        </h1>
        <p className="text-xs text-slate-300">
          Designed specifically for low-wind urban Indian MSME rooftops (Cut-in 1.8 m/s, Silent &lt;35dB)
        </p>
      </div>

      {/* Main Digital Twin */}
      <TulipDigitalTwin />

      {/* Turbine Spec Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Rated Power</span>
            <Zap className="w-4 h-4 text-[#0A84FF]" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">3.0 kW</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Achieved at rated 11.0 m/s wind speed</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Cut-in Wind Speed</span>
            <Wind className="w-4 h-4 text-[#00C896]" />
          </div>
          <p className="text-2xl font-black text-[#00C896]">1.8 m/s</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Starts generating at ultra-low gentle breeze</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Generator PMG Efficiency</span>
            <Activity className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-500">92.4%</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Rare-earth Permanent Magnet Synchronous</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Physical Dimensions</span>
            <Gauge className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">2.4m x 1.6m</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Overall Height / Rotor Diameter</p>
        </div>

      </div>

    </div>
  );
};
