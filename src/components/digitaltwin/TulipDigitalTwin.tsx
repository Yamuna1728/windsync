import React, { useState } from 'react';
import { Wind, Zap, Gauge, Flame, Sparkles, RefreshCw, Cpu, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TulipDigitalTwin: React.FC = () => {
  const { ioTLive, updateSimulator } = useApp();
  const [showFluxLines, setShowFluxLines] = useState(true);

  // Rotation duration in seconds (faster RPM = shorter duration)
  const rotationDuration = ioTLive.rpm > 0 ? Math.max(0.2, (60 / ioTLive.rpm)) : 0;

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
              Tulip VAWT Live Digital Twin
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-[#2563EB] border border-blue-200">
              Physics Engine Active
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-1">
            Real-time mechanical & electro-magnetic simulation synchronized with ESP32 Modbus telemetry
          </p>
        </div>

        {/* Live Physics Metrics */}
        <div className="flex items-center space-x-3 bg-[#F8FAFC] px-4 py-2 rounded-xl border border-[#E2E8F0]">
          <div className="text-right">
            <span className="text-[10px] text-[#64748B] uppercase font-semibold block">Rotor RPM</span>
            <span className="text-lg font-extrabold text-[#10B981]">{ioTLive.rpm} RPM</span>
          </div>
          <div className="h-8 w-px bg-[#E2E8F0]" />
          <div className="text-right">
            <span className="text-[10px] text-[#64748B] uppercase font-semibold block">Wind Speed</span>
            <span className="text-lg font-extrabold text-[#2563EB]">{ioTLive.windSpeed} m/s</span>
          </div>
          <div className="h-8 w-px bg-[#E2E8F0]" />
          <div className="text-right">
            <span className="text-[10px] text-[#64748B] uppercase font-semibold block">Power Output</span>
            <span className="text-lg font-extrabold text-[#F59E0B]">{ioTLive.power} W</span>
          </div>
        </div>
      </div>

      {/* Main Digital Twin Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Animated 3D-style SVG Graphic Stage */}
        <div className="lg:col-span-8 bg-[#1E293B] rounded-2xl p-6 border border-slate-700 relative overflow-hidden flex flex-col items-center justify-center min-h-[420px] text-white">
          
          {/* Background Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

          {/* Wind Flow Streamers */}
          <div className="absolute left-4 top-1/4 space-y-8 opacity-70 pointer-events-none">
            <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 animate-pulse">
              <Wind className="w-4 h-4" />
              <span>{ioTLive.windSpeed} m/s Wind Vector</span>
            </div>
            <div className="w-32 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent rounded-full animate-ping" />
            <div className="w-24 h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full animate-pulse" />
          </div>

          {/* SVG Tulip VAWT + PMG + Power Flow */}
          <svg className="w-80 h-96 z-10 overflow-visible" viewBox="0 0 300 400">
            <defs>
              <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <linearGradient id="pmgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Base Support Tower */}
            <rect x="142" y="240" width="16" height="130" fill="#334155" rx="2" />
            <polygon points="120,370 180,370 160,350 140,350" fill="#1e293b" />
            <rect x="100" y="370" width="100" height="15" fill="#020617" stroke="#334155" rx="3" />

            {/* PMG Generator Housing */}
            <g transform="translate(110, 210)">
              <rect x="0" y="0" width="80" height="36" fill="url(#pmgGrad)" stroke="#2563EB" strokeWidth="1.5" rx="6" />
              <text x="40" y="22" fill="#2563EB" fontSize="10" fontWeight="bold" textAnchor="middle">PMG 3kW</text>
              {/* Magnetic Flux Pulses */}
              {showFluxLines && ioTLive.rpm > 0 && (
                <ellipse cx="40" cy="18" rx="46" ry="24" fill="none" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" className="animate-spin" style={{ animationDuration: '3s' }} />
              )}
            </g>

            {/* ROTATING TULIP BLADES GROUP */}
            <g
              transform="translate(150, 110)"
              style={{
                transformOrigin: '0px 0px',
                animation: ioTLive.rpm > 0 ? `spin ${rotationDuration}s linear infinite` : 'none'
              }}
            >
              {/* Central Shaft */}
              <line x1="0" y1="-70" x2="0" y2="70" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />

              {/* Tulip Curved Blade 1 */}
              <path
                d="M 0 -65 C -45 -40, -50 40, 0 65 C -25 30, -25 -30, 0 -65 Z"
                fill="url(#bladeGrad)"
                opacity="0.9"
                stroke="#38bdf8"
                strokeWidth="1.5"
                filter="url(#glow)"
              />

              {/* Tulip Curved Blade 2 (Symmetrical Offset) */}
              <path
                d="M 0 -65 C 45 -40, 50 40, 0 65 C 25 30, 25 -30, 0 -65 Z"
                fill="url(#bladeGrad)"
                opacity="0.9"
                stroke="#38bdf8"
                strokeWidth="1.5"
                filter="url(#glow)"
              />

              {/* Top Tulip Petal Cap */}
              <circle cx="0" cy="-65" r="8" fill="#F59E0B" stroke="#ffffff" strokeWidth="2" />
            </g>

            {/* Power Cable Flow Animation */}
            <path d="M 150 246 L 150 350 L 250 350" fill="none" stroke="#2563EB" strokeWidth="3" strokeDasharray="6 6" className="animate-pulse" />
            
            {/* Charge Controller Node */}
            <g transform="translate(240, 330)">
              <rect x="0" y="0" width="50" height="40" fill="#0f172a" stroke="#10B981" strokeWidth="2" rx="6" />
              <text x="25" y="24" fill="#10B981" fontSize="9" fontWeight="bold" textAnchor="middle">MPPT</text>
            </g>
          </svg>

          {/* Interactive Toggle for Magnetic Flux */}
          <div className="absolute right-4 bottom-4 flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-slate-300">Magnetic Flux Overlay:</span>
            <button
              onClick={() => setShowFluxLines(!showFluxLines)}
              className={`px-2 py-0.5 text-[10px] font-bold rounded ${showFluxLines ? 'bg-[#2563EB] text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              {showFluxLines ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Sidebar Controls & Parameters */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Quick Simulation Controls */}
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center space-x-1.5">
                <Wind className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Simulate Wind Speed</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#2563EB]">{ioTLive.windSpeed} m/s</span>
            </div>
            <input
              type="range"
              min="0"
              max="16"
              step="0.5"
              value={ioTLive.windSpeed}
              onChange={(e) => updateSimulator({ windSpeed: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
            />
            <div className="flex justify-between text-[10px] text-[#64748B] font-mono">
              <span>0 m/s (Cut-In 1.8)</span>
              <span>11 m/s (Rated)</span>
              <span>16 m/s (Gale)</span>
            </div>
          </div>

          {/* Technical Specifications Card */}
          <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Tulip VAWT Specifications</span>
            </h4>
            <div className="text-xs space-y-2 text-[#0F172A] pt-1">
              <div className="flex justify-between border-b border-[#E2E8F0] pb-1">
                <span className="text-[#64748B]">Rotor Architecture</span>
                <span className="font-semibold text-[#0F172A]">Vertical Axis (Tulip)</span>
              </div>
              <div className="flex justify-between border-b border-[#E2E8F0] pb-1">
                <span className="text-[#64748B]">Rated Power</span>
                <span className="font-semibold text-[#10B981]">3.0 kW @ 11 m/s</span>
              </div>
              <div className="flex justify-between border-b border-[#E2E8F0] pb-1">
                <span className="text-[#64748B]">Cut-in Wind Speed</span>
                <span className="font-semibold text-[#2563EB]">1.8 m/s</span>
              </div>
              <div className="flex justify-between border-b border-[#E2E8F0] pb-1">
                <span className="text-[#64748B]">Rotor Height / Diam</span>
                <span className="font-semibold text-[#0F172A]">2.4 m / 1.6 m</span>
              </div>
              <div className="flex justify-between border-b border-[#E2E8F0] pb-1">
                <span className="text-[#64748B]">Generator Type</span>
                <span className="font-semibold text-[#F59E0B]">Permanent Magnet (PMG)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Acoustic Noise</span>
                <span className="font-semibold text-[#10B981]">&lt;35 dB (Silent)</span>
              </div>
            </div>
          </div>

          {/* Smart Telemetry Sync Notice */}
          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-start space-x-2.5 text-xs text-[#0F172A]">
            <Zap className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <p className="text-slate-700">
              Telemetry streams at 2-second intervals via ESP32 Modbus RTU mapped over MQTT topic <code className="text-[#10B981] bg-white border border-[#E2E8F0] px-1 py-0.5 rounded font-mono">windsync/plant01/vawt/live</code>.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
