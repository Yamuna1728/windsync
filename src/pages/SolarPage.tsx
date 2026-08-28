import React from 'react';
import { Sun, Thermometer, Zap, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SolarPage: React.FC = () => {
  const { ioTLive, selectedPlant } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2">
          <Sun className="w-5 h-5 text-amber-400" />
          <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-amber-500/20 text-amber-300">
            Solar PV Integration
          </span>
        </div>
        <h1 className="text-2xl font-black tracking-tight">
          Solar PV Array Management ({selectedPlant.solarKw} kW Array)
        </h1>
        <p className="text-xs text-slate-300">
          Complementary solar energy harvesting synchronized with Tulip VAWT wind generation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Solar Power Output</span>
          <p className="text-3xl font-black text-amber-500">{ioTLive.solarOutput} W</p>
          <span className="text-xs text-slate-500">Active MPPT Tracking</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Solar Irradiance</span>
          <p className="text-3xl font-black text-amber-600 dark:text-amber-400">{ioTLive.solarIrradiance} W/m²</p>
          <span className="text-xs text-slate-500">Pyranometer Sensor</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Panel Temperature</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{ioTLive.panelTemp} °C</p>
          <span className="text-xs text-slate-500">Thermal derating coefficient: -0.38%/°C</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today Solar Yield</span>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {(selectedPlant.solarKw * 4.2).toFixed(1)} kWh
          </p>
          <span className="text-xs text-slate-500">Monthly: ~{Math.round(selectedPlant.solarKw * 125)} kWh</span>
        </div>

      </div>

    </div>
  );
};
