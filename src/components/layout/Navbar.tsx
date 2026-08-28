import React from 'react';
import {
  Wind,
  Bell,
  ShoppingCart,
  Radio,
  Sliders,
  Sparkles,
  ChevronDown,
  Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const {
    user,
    setUserRole,
    plants,
    selectedPlant,
    setSelectedPlant,
    ioTLive,
    alerts,
    mode,
    setMode,
    cartCount,
    activeTab,
    setActiveTab
  } = useApp();

  const unresolvedAlerts = alerts.filter(a => !a.resolved);

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A] border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2563EB] via-[#10B981] to-[#F59E0B] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-[#0F172A] rounded-[10px] flex items-center justify-center">
                <Wind className="w-6 h-6 text-[#2563EB] animate-spin" style={{ animationDuration: `${Math.max(1, 15 - ioTLive.windSpeed)}s` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-[#F8FAFC]">
                  Wind<span className="text-[#2563EB]">Sync</span>
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] font-medium">
                AI Renewable Energy Platform
              </p>
            </div>
          </div>

          {/* Plant Selector */}
          <div className="hidden md:flex items-center space-x-2 bg-[#1E293B] px-3 py-1.5 rounded-lg border border-slate-700">
            <Building2 className="w-4 h-4 text-[#2563EB]" />
            <select
              value={selectedPlant.id}
              onChange={(e) => {
                const p = plants.find(plant => plant.id === e.target.value);
                if (p) setSelectedPlant(p);
              }}
              className="bg-transparent text-sm font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
            >
              {plants.map(p => (
                <option key={p.id} value={p.id} className="bg-[#1E293B] text-[#F8FAFC]">
                  {p.name} ({p.city})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8]" />
          </div>

          {/* Live vs Simulation & Quick Tools */}
          <div className="flex items-center space-x-3">
            
            {/* Mode Switcher */}
            <div className="flex items-center bg-[#1E293B] p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => setMode('simulation')}
                className={`flex items-center space-x-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'simulation'
                    ? 'bg-[#2563EB] text-[#F8FAFC] shadow-xs'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sim</span>
              </button>
              <button
                onClick={() => setMode('live')}
                className={`flex items-center space-x-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'live'
                    ? 'bg-[#10B981] text-[#F8FAFC] shadow-xs'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span className="hidden sm:inline">ESP32 Live</span>
              </button>
            </div>

            {/* AI Copilot Trigger */}
            <button
              onClick={() => setActiveTab('copilot')}
              className={`p-2 rounded-xl transition-all border ${
                activeTab === 'copilot'
                  ? 'bg-[#2563EB] border-[#2563EB] text-[#F8FAFC]'
                  : 'bg-[#1E293B] border-slate-700 text-[#94A3B8] hover:border-[#2563EB] hover:text-[#F8FAFC]'
              }`}
              title="WindSync AI Copilot"
            >
              <Sparkles className="w-4 h-4 text-[#2563EB]" />
            </button>

            {/* Marketplace Cart */}
            <button
              onClick={() => setActiveTab('marketplace')}
              className="relative p-2 rounded-xl bg-[#1E293B] border border-slate-700 text-[#94A3B8] hover:border-[#2563EB] hover:text-[#F8FAFC] transition-all"
              title="Marketplace Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#2563EB] text-[#F8FAFC] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Notifications */}
            <button
              onClick={() => setActiveTab('notifications')}
              className="relative p-2 rounded-xl bg-[#1E293B] border border-slate-700 text-[#94A3B8] hover:border-[#2563EB] hover:text-[#F8FAFC] transition-all"
              title="Notification Center"
            >
              <Bell className="w-4 h-4" />
              {unresolvedAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-[#F8FAFC] text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {unresolvedAlerts.length}
                </span>
              )}
            </button>

            {/* User Profile & Role Selector */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-700">
              <img
                src={user.avatarUrl}
                alt={user.name}
                onClick={() => setActiveTab('profile')}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#2563EB] cursor-pointer"
              />
              <div className="hidden lg:block">
                <p className="text-xs font-bold text-[#F8FAFC] leading-none">
                  {user.name}
                </p>
                <div className="flex items-center space-x-1 mt-0.5">
                  <select
                    value={user.role}
                    onChange={(e) => setUserRole(e.target.value as any)}
                    className="text-[10px] font-semibold bg-transparent text-[#2563EB] focus:outline-none cursor-pointer"
                  >
                    <option value="msme_owner">MSME Owner</option>
                    <option value="plant_manager">Plant Manager</option>
                    <option value="technician">Field Tech</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
