import React, { useState } from 'react';
import { Radio, Database, Server, RefreshCw, Cpu, Activity, Download, Search, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generate10kTelemetryRecords } from '../data/mockData';

export const IoTMonitoringPage: React.FC = () => {
  const { ioTLive, mode, setMode } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Load sample of 10,000+ IoT records
  const [records] = useState(() => generate10kTelemetryRecords());

  const filteredRecords = records.filter(r => 
    r.timestamp.includes(searchTerm) || 
    r.windSpeed.toString().includes(searchTerm) ||
    r.power.toString().includes(searchTerm)
  );

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Radio className="w-5 h-5 text-emerald-500 animate-pulse" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              IoT Live Telemetry & ESP32 Engine
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time REST API & MQTT stream architecture with 10,000+ historical IoT sensor logs
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setMode(mode === 'simulation' ? 'live' : 'simulation')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center space-x-2 ${
              mode === 'live'
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Mode: {mode === 'live' ? 'ESP32 Hardware Live' : 'Simulation Mode'}</span>
          </button>
        </div>
      </div>

      {/* Architecture Pipeline Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          ESP32 IoT Sensor Pipeline Architecture
        </h3>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pt-2">
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-cyan-300">
            Tulip VAWT & PV
          </div>
          <span className="text-slate-500">&rarr;</span>
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-amber-300">
            PMG & Hall Sensors
          </div>
          <span className="text-slate-500">&rarr;</span>
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-emerald-300">
            ESP32 Microcontroller
          </div>
          <span className="text-slate-500">&rarr;</span>
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-blue-300">
            REST API & MQTT Broker
          </div>
          <span className="text-slate-500">&rarr;</span>
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-purple-300">
            Express + MongoDB
          </div>
          <span className="text-slate-500">&rarr;</span>
          <div className="p-2.5 rounded-lg bg-[#0A84FF] text-white font-bold">
            WindSync Dashboard
          </div>
        </div>
      </div>

      {/* Live Stream Sensor Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Wind Speed</span>
          <p className="text-lg font-bold text-[#0A84FF]">{ioTLive.windSpeed} m/s</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Rotor Speed</span>
          <p className="text-lg font-bold text-[#00C896]">{ioTLive.rpm} RPM</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Bus Voltage</span>
          <p className="text-lg font-bold text-amber-500">{ioTLive.voltage} V</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Current Flow</span>
          <p className="text-lg font-bold text-purple-500">{ioTLive.current} A</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Frequency</span>
          <p className="text-lg font-bold text-emerald-500">{ioTLive.frequency} Hz</p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Ambient Temp</span>
          <p className="text-lg font-bold text-slate-900 dark:text-white">{ioTLive.ambientTemp} °C</p>
        </div>
      </div>

      {/* 10,000+ Telemetry Records Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Database className="w-4 h-4 text-[#0A84FF]" />
              <span>10,000+ IoT Telemetry Sensor Records</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing high-frequency 5-minute telemetry logs stored in MongoDB
            </p>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search timestamp or value..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none border border-slate-200 dark:border-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto max-h-96 rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase sticky top-0">
              <tr>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Wind Speed</th>
                <th className="p-3">RPM</th>
                <th className="p-3">Power</th>
                <th className="p-3">Voltage</th>
                <th className="p-3">Battery SOC</th>
                <th className="p-3">Solar Irradiance</th>
                <th className="p-3">ESP32 Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-800 dark:text-slate-200">
              {filteredRecords.slice(0, 50).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-3 whitespace-nowrap">{new Date(row.timestamp).toLocaleString('en-IN')}</td>
                  <td className="p-3 text-[#0A84FF] font-semibold">{row.windSpeed} m/s</td>
                  <td className="p-3 text-[#00C896] font-semibold">{row.rpm}</td>
                  <td className="p-3 text-amber-500 font-semibold">{row.power} W</td>
                  <td className="p-3">{row.voltage} V</td>
                  <td className="p-3 text-emerald-600 font-semibold">{row.batterySoc}%</td>
                  <td className="p-3">{row.solarIrradiance} W/m²</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 text-[10px] rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-sans font-bold">
                      Online
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
