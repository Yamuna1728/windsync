import React from 'react';
import { Building2, MapPin, Zap, IndianRupee, Phone, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MultiPlantPage: React.FC = () => {
  const { plants, selectedPlant, setSelectedPlant } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Multi-Plant Enterprise Management
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Monitoring 8 MSME plants across Chennai, Coimbatore, Madurai, Hyderabad, Bengaluru, Pune, Ahmedabad & Kochi
          </p>
        </div>

        <div className="px-4 py-2 bg-blue-50 dark:bg-blue-950/60 rounded-xl border border-blue-200 dark:border-blue-800 text-xs text-[#0A84FF] font-bold">
          Total Network Capacity: 178 kW Hybrid Wind-Solar
        </div>
      </div>

      {/* Grid of Indian Plants */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plants.map((p) => {
          const isSelected = p.id === selectedPlant.id;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedPlant(p)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                isSelected
                  ? 'bg-blue-50/80 dark:bg-blue-950/40 border-[#0A84FF] ring-2 ring-[#0A84FF]/20 shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#0A84FF]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    {p.city}, India
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{p.company}</p>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                  p.status === 'optimal'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}>
                  {p.status.toUpperCase()}
                </span>
              </div>

              <div className="text-xs space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-500">Capacity:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{p.capacityKw} kW ({p.vawtCount} Tulip VAWT)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Today Gen:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{p.todayGenKwh} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Monthly Savings:</span>
                  <span className="font-bold text-[#0A84FF]">₹{(p.monthlySavingsInr / 1000).toFixed(1)}k</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center space-x-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  <span>{p.managerName}</span>
                </span>
                <span className="font-semibold text-[#0A84FF]">{isSelected ? 'Active Selection' : 'Select Plant'}</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
