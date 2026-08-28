import React from 'react';
import { Sliders, Wind, Sun, BatteryCharging, Thermometer, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TulipDigitalTwin } from '../components/digitaltwin/TulipDigitalTwin';

export const SimulatorPage: React.FC = () => {
  const { ioTLive, updateSimulator } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-[#0A84FF]" />
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-500/20 text-blue-300">
              Interactive Hardware Physics Simulator
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            WindSync Physics & Environmental Simulator
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Adjust wind speed, ambient temperature, battery SOC/SOH, and solar irradiance. All dashboard metrics & Digital Twin update live!
          </p>
        </div>

        <button
          onClick={() => updateSimulator({ windSpeed: 6.8, ambientTemp: 31.2, batterySoc: 82.4, batterySoh: 96.8, solarIrradiance: 720 })}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-xl transition-all flex items-center space-x-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Main Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Slider 1: Wind Speed */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
              <Wind className="w-4 h-4 text-[#0A84FF]" />
              <span>Wind Speed (m/s)</span>
            </span>
            <span className="text-sm font-extrabold text-[#0A84FF]">{ioTLive.windSpeed} m/s</span>
          </div>
          <input
            type="range"
            min="0"
            max="16"
            step="0.2"
            value={ioTLive.windSpeed}
            onChange={(e) => updateSimulator({ windSpeed: parseFloat(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0A84FF]"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>0 m/s (Idle)</span>
            <span>11 m/s (Rated 3kW)</span>
            <span>16 m/s (Gale)</span>
          </div>
        </div>

        {/* Slider 2: Solar Irradiance */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Solar Irradiance (W/m²)</span>
            </span>
            <span className="text-sm font-extrabold text-amber-500">{ioTLive.solarIrradiance} W/m²</span>
          </div>
          <input
            type="range"
            min="0"
            max="1200"
            step="10"
            value={ioTLive.solarIrradiance}
            onChange={(e) => updateSimulator({ solarIrradiance: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>0 W/m² (Night)</span>
            <span>600 W/m² (Cloudy)</span>
            <span>1200 W/m² (Peak Noon)</span>
          </div>
        </div>

        {/* Slider 3: Battery SOC */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
              <BatteryCharging className="w-4 h-4 text-[#00C896]" />
              <span>Battery SOC (%)</span>
            </span>
            <span className="text-sm font-extrabold text-[#00C896]">{ioTLive.batterySoc}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            step="1"
            value={ioTLive.batterySoc}
            onChange={(e) => updateSimulator({ batterySoc: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00C896]"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>5% (Low Warning)</span>
            <span>50% (Balanced)</span>
            <span>100% (Fully Charged)</span>
          </div>
        </div>

        {/* Slider 4: Battery SOH */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
              <BatteryCharging className="w-4 h-4 text-emerald-600" />
              <span>Battery SOH (%)</span>
            </span>
            <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">{ioTLive.batterySoh}%</span>
          </div>
          <input
            type="range"
            min="60"
            max="100"
            step="0.5"
            value={ioTLive.batterySoh}
            onChange={(e) => updateSimulator({ batterySoh: parseFloat(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>60% (Requires Service)</span>
            <span>80% (Grade B)</span>
            <span>100% (New Pack)</span>
          </div>
        </div>

        {/* Slider 5: Ambient Temperature */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-2">
              <Thermometer className="w-4 h-4 text-red-500" />
              <span>Ambient Temp (°C)</span>
            </span>
            <span className="text-sm font-extrabold text-red-500">{ioTLive.ambientTemp} °C</span>
          </div>
          <input
            type="range"
            min="15"
            max="50"
            step="0.5"
            value={ioTLive.ambientTemp}
            onChange={(e) => updateSimulator({ ambientTemp: parseFloat(e.target.value) })}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>15°C (Cool)</span>
            <span>35°C (Standard Indian Summer)</span>
            <span>50°C (Extreme Heat)</span>
          </div>
        </div>

      </div>

      {/* Live Reacting Digital Twin */}
      <TulipDigitalTwin />

    </div>
  );
};
