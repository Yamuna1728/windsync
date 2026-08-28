import React from 'react';
import { BatteryCharging, ShieldCheck, Thermometer, Zap, Recycle, Calendar, Activity, Cpu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { batteryPassportData } from '../data/mockData';

export const BatteryPage: React.FC = () => {
  const { ioTLive } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2">
          <BatteryCharging className="w-5 h-5 text-[#00C896]" />
          <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-500/20 text-emerald-300">
            LiFePO4 Chemistry Storage
          </span>
        </div>
        <h1 className="text-2xl font-black tracking-tight">
          LiFePO4 Smart Battery Storage & Passport
        </h1>
        <p className="text-xs text-slate-300">
          6,000+ cycle Lithium Iron Phosphate with cloud BMS active balancing and circular economy recycling tracking
        </p>
      </div>

      {/* Main Battery Status Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">State of Charge (SOC)</span>
          <p className="text-3xl font-black text-[#00C896]">{ioTLive.batterySoc}%</p>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#00C896] rounded-full" style={{ width: `${ioTLive.batterySoc}%` }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">State of Health (SOH)</span>
          <p className="text-3xl font-black text-[#0A84FF]">{ioTLive.batterySoh}%</p>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Grade A+ Active Cells</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Battery Temperature</span>
          <p className="text-3xl font-black text-amber-500">{ioTLive.batteryTemp} °C</p>
          <span className="text-xs text-slate-500">Thermal cutoff @ 60°C</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Cycle Count</span>
          <p className="text-3xl font-black text-purple-500">{batteryPassportData.cycleCount}</p>
          <span className="text-xs text-slate-500">3,518 cycles remaining</span>
        </div>

      </div>

      {/* Battery Passport Certificate */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-emerald-500 text-white">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                EU / BIS Digital Battery Passport
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Serial No: {batteryPassportData.serialNumber}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            ESG Compliant & Verified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Manufacturer</span>
            <p className="font-bold text-slate-900 dark:text-white">{batteryPassportData.manufacturer}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Nominal Capacity / Voltage</span>
            <p className="font-bold text-slate-900 dark:text-white">{batteryPassportData.nominalCapacityKwh} kWh ({batteryPassportData.nominalVoltageV}V)</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Estimated Lifespan</span>
            <p className="font-bold text-emerald-600 dark:text-emerald-400">{batteryPassportData.estimatedEolYears} Years</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Manufacturing CO2 Footprint</span>
            <p className="font-bold text-slate-900 dark:text-white">{batteryPassportData.carbonFootprintMfgKg} kg CO2</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Recycling Partner</span>
            <p className="font-bold text-slate-900 dark:text-white">{batteryPassportData.recyclingPartner}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
            <span className="text-slate-400 uppercase font-semibold text-[10px]">Installation Date</span>
            <p className="font-bold text-slate-900 dark:text-white">{batteryPassportData.installedDate}</p>
          </div>
        </div>

        {/* Recycling & EOL Advice */}
        <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 flex items-start space-x-3 text-xs">
          <Recycle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-emerald-900 dark:text-emerald-200">
            <strong>Circular Economy Recommendation:</strong> At End-of-Life (projected year 2035), this LiFePO4 battery pack will be collected by Attero Recycling India. Up to 98.4% of Lithium, Iron, and Phosphate active salts will be recovered for new cell production.
          </p>
        </div>
      </div>

    </div>
  );
};
