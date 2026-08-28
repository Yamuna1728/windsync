import React, { useState } from 'react';
import {
  CloudSun, Activity, BrainCircuit, Leaf, Globe2, HardDrive, Boxes, Users, CreditCard, Bell, FileText, ShieldCheck, Wrench, User, Settings, CheckCircle, Search, AlertTriangle, Phone, Mail, Building2, Download, RefreshCw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { sampleCustomers, sampleDevices, sampleAlerts, sampleDocuments, sampleInvoices } from '../data/mockData';

export const BusinessModules: React.FC<{ moduleType: string }> = ({ moduleType }) => {
  const { ioTLive, selectedPlant, user, alerts, resolveAlert, theme, toggleTheme } = useApp();

  // Weather Intelligence
  if (moduleType === 'weather') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center space-x-2">
            <CloudSun className="w-5 h-5 text-amber-500" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Weather Intelligence & AI Charge Strategy</h1>
          </div>
          <p className="text-xs text-slate-500">Live meteorological forecast for {selectedPlant.city}, Tamil Nadu</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 space-y-1">
            <span className="text-xs text-slate-500 uppercase font-semibold">Wind Speed Forecast</span>
            <p className="text-2xl font-black text-[#0A84FF]">{ioTLive.windSpeed} m/s Gusting to 9.2 m/s</p>
          </div>
          <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 space-y-1">
            <span className="text-xs text-slate-500 uppercase font-semibold">Temperature & Humidity</span>
            <p className="text-2xl font-black text-amber-500">{ioTLive.ambientTemp} °C / {ioTLive.humidity}% RH</p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 space-y-1">
            <span className="text-xs text-slate-500 uppercase font-semibold">Solar Irradiance Forecast</span>
            <p className="text-2xl font-black text-[#00C896]">High (720 W/m² Clear Skies)</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2">
          <h3 className="text-sm font-bold text-emerald-400">AI Recommended Battery Charging Strategy</h3>
          <p className="text-xs text-slate-300">
            Strong afternoon wind thermal convection expected between 14:00 and 18:00. Maintain LiFePO4 battery at 80% to absorb peak 3.2kW wind-solar surges without grid curtailment.
          </p>
        </div>
      </div>
    );
  }

  // Predictive Health
  if (moduleType === 'predictive') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">AI Predictive Maintenance Engine</h1>
          </div>
          <p className="text-xs text-slate-500">Acoustic vibration analysis & bearing failure prediction</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Rotor Bearing Wear</span>
            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">94.2% Healthy</p>
            <p className="text-xs text-slate-500">Predicted Failure Prob: 2.1%</p>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase">PMG Generator Stator Temp</span>
            <p className="text-2xl font-black text-[#0A84FF]">{parseFloat((ioTLive.ambientTemp + 4.2).toFixed(1))} °C</p>
            <p className="text-xs text-slate-500">Predicted Overheat Prob: 1.4%</p>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Recommended Service Date</span>
            <p className="text-2xl font-black text-amber-500">15th Aug 2026</p>
            <p className="text-xs text-slate-500">Synthetic grease relubrication</p>
          </div>
        </div>
      </div>
    );
  }

  // Customer CRM
  if (moduleType === 'customers') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Customer Relationship Management (MSME Clients)</h1>
          <p className="text-xs text-slate-500">Indian MSME enterprise clients across South & West India</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sampleCustomers.map((c) => (
            <div key={c.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.name}</h3>
                  <p className="text-xs font-semibold text-[#0A84FF]">{c.companyName}</p>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {c.status}
                </span>
              </div>
              <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <p>📍 {c.address}</p>
                <p>📞 {c.phone}</p>
                <p>🏭 Industry: {c.industryType} ({c.installedCapacityKw} kW)</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Payments & Invoices
  if (moduleType === 'payments') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Payments & AMC Invoices (Rupees ₹)</h1>
          <p className="text-xs text-slate-500">Billing records and AMC contracts</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500">
              <tr>
                <th className="p-3">Invoice No</th>
                <th className="p-3">Client</th>
                <th className="p-3">Description</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sampleInvoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="p-3 font-mono font-bold text-[#0A84FF]">{inv.invoiceNo}</td>
                  <td className="p-3 font-semibold">{inv.companyName}</td>
                  <td className="p-3">{inv.description}</td>
                  <td className="p-3 font-bold">₹{inv.amountInr.toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Documents
  if (moduleType === 'documents') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Document Repository (CAD / SLD / Compliance)</h1>
          <p className="text-xs text-slate-500">Download single-line diagrams, sensor specs & CAD files</p>
        </div>

        <div className="space-y-3">
          {sampleDocuments.map((doc) => (
            <div key={doc.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">{doc.title}</h4>
                <p className="text-[11px] text-slate-500">{doc.category} &bull; {doc.fileSizeMb} MB &bull; {doc.version}</p>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-[#0A84FF] text-white text-xs font-bold flex items-center space-x-1">
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Notifications
  if (moduleType === 'notifications') {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Notification & Alert Center</h1>
          <p className="text-xs text-slate-500">System warnings, maintenance triggers & sensor anomalies</p>
        </div>

        <div className="space-y-3">
          {alerts.map((a) => (
            <div key={a.id} className={`p-4 rounded-xl border flex items-start justify-between ${a.resolved ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60' : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50'}`}>
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-200 text-amber-900 mr-2">{a.category}</span>
                <h4 className="text-xs font-bold inline">{a.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{a.description}</p>
                <p className="text-[10px] text-slate-400 mt-1">Action: {a.actionRequired}</p>
              </div>
              {!a.resolved && (
                <button onClick={() => resolveAlert(a.id)} className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold shrink-0 ml-3">
                  Resolve
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Fallback for Devices, Assets, Admin, Technician, Profile, Settings, AI Insights, Carbon, Sustainability
  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white capitalize">
          {moduleType.replace('-', ' ')} Module
        </h1>
        <p className="text-xs text-slate-500">
          Plant: {selectedPlant.name} &bull; City: {selectedPlant.city} &bull; Udyam MSME Verified
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
        <p className="text-slate-700 dark:text-slate-300 font-medium">
          Active IoT Telemetry synchronized with ESP32 gateway at 192.168.1.104. Current Wind Power is <strong>{ioTLive.power} W</strong> and Battery SOC is <strong>{ioTLive.batterySoc}%</strong>.
        </p>
      </div>
    </div>
  );
};
