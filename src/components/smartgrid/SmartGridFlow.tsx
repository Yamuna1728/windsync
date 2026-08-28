import React from 'react';
import { Wind, Sun, BatteryCharging, Zap, Factory, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SmartGridFlow: React.FC = () => {
  const { ioTLive, selectedPlant } = useApp();

  const totalGenW = ioTLive.power + ioTLive.solarOutput;
  const netGridW = ioTLive.gridPowerImport > 0 ? -ioTLive.gridPowerImport : ioTLive.gridPowerExport;

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-xl font-bold text-[#0F172A]">
              Smart Hybrid Microgrid Flow
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">
              Bi-Directional Node Active
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-1">
            Real-time energy routing between Wind VAWT, Solar PV, LiFePO4 Battery, TANGEDCO/Grid & {selectedPlant.company} Factory Load
          </p>
        </div>

        {/* Total Generation Summary */}
        <div className="flex items-center space-x-4 bg-[#F8FAFC] px-4 py-2 rounded-xl border border-[#E2E8F0]">
          <div>
            <span className="text-[10px] text-[#64748B] font-semibold uppercase block">Total Generation</span>
            <span className="text-base font-extrabold text-[#10B981]">{totalGenW} W</span>
          </div>
          <div className="h-6 w-px bg-[#E2E8F0]" />
          <div>
            <span className="text-[10px] text-[#64748B] font-semibold uppercase block">Factory Load</span>
            <span className="text-base font-extrabold text-[#0F172A]">{ioTLive.factoryLoad} W</span>
          </div>
        </div>
      </div>

      {/* Grid Canvas Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        
        {/* Source Column 1: Renewable Sources */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Renewable Power Sources
          </h3>

          {/* Tulip Wind VAWT Box */}
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-[#2563EB] text-white shadow-xs">
                <Wind className="w-5 h-5 animate-spin" style={{ animationDuration: `${Math.max(1, 15 - ioTLive.windSpeed)}s` }} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">Tulip VAWT Array</h4>
                <p className="text-xs text-[#64748B]">{ioTLive.windSpeed} m/s ({ioTLive.rpm} RPM)</p>
              </div>
            </div>
            <span className="text-sm font-extrabold text-[#2563EB]">+{ioTLive.power} W</span>
          </div>

          {/* Solar PV Array Box */}
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-[#F59E0B] text-white shadow-xs">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">Solar PV Panels</h4>
                <p className="text-xs text-[#64748B]">{ioTLive.solarIrradiance} W/m² Irradiance</p>
              </div>
            </div>
            <span className="text-sm font-extrabold text-[#F59E0B]">+{ioTLive.solarOutput} W</span>
          </div>
        </div>

        {/* Central Router / Storage Column 2 */}
        <div className="space-y-4 flex flex-col justify-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] text-center">
            Smart Router & Battery Bank
          </h3>

          {/* LiFePO4 Battery Box */}
          <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#10B981]/40 text-center space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-center space-x-2">
              <BatteryCharging className="w-6 h-6 text-[#10B981] animate-pulse" />
              <h4 className="text-base font-bold text-[#0F172A]">LiFePO4 Battery Pack</h4>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold pt-1">
              <div className="bg-white p-2 rounded-lg border border-emerald-200">
                <span className="text-[#64748B] block text-[10px]">SOC</span>
                <span className="text-[#10B981] font-extrabold text-sm">{ioTLive.batterySoc}%</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-emerald-200">
                <span className="text-[#64748B] block text-[10px]">SOH</span>
                <span className="text-[#10B981] font-extrabold text-sm">{ioTLive.batterySoh}%</span>
              </div>
            </div>
            <p className="text-[11px] text-emerald-800 font-medium">
              Cell Temp: {ioTLive.batteryTemp}°C | Voltage: {ioTLive.batteryVoltage}V
            </p>
          </div>
        </div>

        {/* Demand & Grid Column 3 */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Consumers & Utility Grid
          </h3>

          {/* Factory Load Box */}
          <div className="p-4 rounded-xl bg-slate-100 border border-[#E2E8F0] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-[#1E293B] text-white shadow-xs">
                <Factory className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">Factory Load</h4>
                <p className="text-xs text-[#64748B]">CNC Machines & Lighting</p>
              </div>
            </div>
            <span className="text-sm font-extrabold text-[#0F172A]">-{ioTLive.factoryLoad} W</span>
          </div>

          {/* Bi-Directional Grid Meter */}
          <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-purple-600 text-white shadow-xs">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">Commercial Grid</h4>
                <p className="text-xs text-[#64748B]">TANGEDCO / Commercial Tariff</p>
              </div>
            </div>
            <span className={`text-sm font-extrabold ${netGridW < 0 ? 'text-[#F59E0B]' : 'text-[#10B981]'}`}>
              {netGridW < 0 ? `Import ${Math.abs(netGridW)} W` : `Export ${netGridW} W`}
            </span>
          </div>
        </div>

      </div>

      {/* Footer Financial & Carbon Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0] text-center">
        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="text-[11px] text-[#64748B] font-medium block">Daily Cost Savings</span>
          <span className="text-lg font-bold text-[#10B981]">₹{ioTLive.dailySavingsInr} / day</span>
        </div>
        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="text-[11px] text-[#64748B] font-medium block">Today CO2 Displaced</span>
          <span className="text-lg font-bold text-[#2563EB]">{ioTLive.carbonSavedKg} kg CO2</span>
        </div>
        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
          <span className="text-[11px] text-[#64748B] font-medium block">Grid Dependency</span>
          <span className="text-lg font-bold text-purple-600">
            {Math.round((ioTLive.gridPowerImport / ioTLive.factoryLoad) * 100)}%
          </span>
        </div>
      </div>

    </div>
  );
};
