import React from 'react';
import {
  Wind,
  Zap,
  IndianRupee,
  Activity,
  Gauge,
  ShieldAlert,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  BatteryCharging
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TulipDigitalTwin } from '../components/digitaltwin/TulipDigitalTwin';
import { SmartGridFlow } from '../components/smartgrid/SmartGridFlow';

export const DashboardPage: React.FC = () => {
  const { ioTLive, selectedPlant, alerts, setActiveTab } = useApp();

  const unresolvedAlerts = alerts.filter(a => !a.resolved);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Banner / Plant Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#1E293B] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#2563EB]/20 text-blue-300 border border-[#2563EB]/30">
              {selectedPlant.city}, Tamil Nadu
            </span>
            <span className="text-xs text-slate-300">| Udyam MSME Registered</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            {selectedPlant.name}
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl">
            {selectedPlant.address} &bull; Capacity: {selectedPlant.capacityKw} kW Hybrid ({selectedPlant.vawtCount} Tulip VAWT + {selectedPlant.solarKw}kW PV + {selectedPlant.batteryKwh}kWh Storage)
          </p>
        </div>

        <div className="relative z-10 flex items-center space-x-3">
          <button
            onClick={() => setActiveTab('simulator')}
            className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Simulator</span>
          </button>
          <button
            onClick={() => setActiveTab('copilot')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs rounded-xl transition-all flex items-center space-x-2"
          >
            <span>Ask AI Copilot</span>
          </button>
        </div>
      </div>

      {/* Grid of Key Performance Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* Today Generation */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Today's Gen</span>
            <Zap className="w-4 h-4 text-[#2563EB]" />
          </div>
          <p className="text-xl font-extrabold text-[#F8FAFC]">
            {selectedPlant.todayGenKwh} <span className="text-xs font-normal text-[#94A3B8]">kWh</span>
          </p>
          <span className="text-[10px] text-[#10B981] font-semibold flex items-center">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> +12.4% vs avg
          </span>
        </div>

        {/* Current Power */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Current Power</span>
            <Activity className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className="text-xl font-extrabold text-[#10B981]">
            {ioTLive.power + ioTLive.solarOutput} <span className="text-xs font-normal text-[#94A3B8]">W</span>
          </p>
          <span className="text-[10px] text-[#94A3B8] font-medium">
            Wind: {ioTLive.power}W | Solar: {ioTLive.solarOutput}W
          </span>
        </div>

        {/* Wind Speed & RPM */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Wind & RPM</span>
            <Wind className="w-4 h-4 text-[#2563EB]" />
          </div>
          <p className="text-xl font-extrabold text-[#F8FAFC]">
            {ioTLive.windSpeed} <span className="text-xs font-normal text-[#94A3B8]">m/s</span>
          </p>
          <span className="text-[10px] text-[#2563EB] font-semibold">
            {ioTLive.rpm} RPM (Cut-in 1.8)
          </span>
        </div>

        {/* Voltage & Current */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Bus V / I</span>
            <Gauge className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <p className="text-xl font-extrabold text-[#F8FAFC]">
            {ioTLive.voltage} <span className="text-xs font-normal text-[#94A3B8]">V</span>
          </p>
          <span className="text-[10px] text-[#F59E0B] font-semibold">
            {ioTLive.current} A Current Flow
          </span>
        </div>

        {/* Battery SOC & SOH */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Battery SOC</span>
            <BatteryCharging className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className="text-xl font-extrabold text-[#10B981]">
            {ioTLive.batterySoc}%
          </p>
          <span className="text-[10px] text-[#94A3B8] font-medium">
            SOH: {ioTLive.batterySoh}% | {ioTLive.batteryTemp}°C
          </span>
        </div>

        {/* Monthly Savings */}
        <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span className="text-[11px] font-bold uppercase tracking-wider">Monthly Savings</span>
            <IndianRupee className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className="text-xl font-extrabold text-[#10B981]">
            ₹{(selectedPlant.monthlySavingsInr / 1000).toFixed(1)}k
          </p>
          <span className="text-[10px] text-[#10B981] font-semibold">
            Annual: ₹{((selectedPlant.monthlySavingsInr * 12) / 100000).toFixed(2)} Lakhs
          </span>
        </div>

      </div>

      {/* Live Digital Twin Section */}
      <TulipDigitalTwin />

      {/* Smart Grid Section */}
      <SmartGridFlow />

      {/* Predictive Maintenance & Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Alerts & Warnings Widget */}
        <div className="bg-[#1E293B] rounded-2xl p-6 border border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-[#F59E0B]" />
              <h3 className="text-base font-bold text-[#F8FAFC]">Active System Alerts</h3>
            </div>
            <button
              onClick={() => setActiveTab('notifications')}
              className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center"
            >
              View All ({unresolvedAlerts.length}) <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="space-y-3">
            {unresolvedAlerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="p-3.5 rounded-xl bg-[#0F172A] border border-amber-900/40 flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-[#F59E0B]/20 text-[#F59E0B]">
                      {alert.category}
                    </span>
                    <span className="text-xs font-bold text-[#F8FAFC]">{alert.title}</span>
                  </div>
                  <p className="text-xs text-[#94A3B8]">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictive Maintenance Snapshot Widget */}
        <div className="bg-[#1E293B] rounded-2xl p-6 border border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-[#2563EB]" />
              <h3 className="text-base font-bold text-[#F8FAFC]">AI Health & Diagnostics</h3>
            </div>
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#10B981]/20 text-[#10B981]">
              Low Risk
            </span>
          </div>

          <div className="space-y-3 text-xs text-[#F8FAFC]">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <span className="text-[#94A3B8]">Rotor Bearing Acoustic Wear</span>
              <span className="font-bold text-[#10B981]">94.2% Optimal</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <span className="text-[#94A3B8]">LiFePO4 Remaining Useful Life</span>
              <span className="font-bold text-[#2563EB]">9.6 Years (3518 cycles)</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <span className="text-[#94A3B8]">Next Service Recommended</span>
              <span className="font-bold text-[#F59E0B]">15th August 2026</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
