import React, { useState } from 'react';
import { Calculator, TrendingUp, IndianRupee, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const CostRoiPage: React.FC = () => {
  const [selectedKw, setSelectedKw] = useState<number>(3);
  const [tariffInr, setTariffInr] = useState<number>(8.5); // Commercial Tariff in Tamil Nadu/Karnataka

  const systemCost = selectedKw * 60000;
  const installCost = selectedKw * 8000;
  const totalInvestment = systemCost + installCost;

  const dailyGenKwh = selectedKw * 4.2;
  const annualGenKwh = Math.round(dailyGenKwh * 365);
  const annualSavingsInr = Math.round(annualGenKwh * tariffInr);

  const paybackYears = parseFloat((totalInvestment / annualSavingsInr).toFixed(1));
  const tenYearProfitInr = Math.round((annualSavingsInr * 10) - totalInvestment);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              System Cost & ROI Financial Calculator
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Calculate system pricing, payback period, and 10-year net savings for Indian MSMEs
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
          Commercial Tariff Rate: ₹{tariffInr}/kWh
        </div>
      </div>

      {/* Interactive System Capacity Selection */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Select Plant Hybrid System Size:
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 5].map((kw) => (
              <button
                key={kw}
                onClick={() => setSelectedKw(kw)}
                className={`p-4 rounded-xl border text-center transition-all ${
                  selectedKw === kw
                    ? 'bg-[#0A84FF] text-white border-[#0A84FF] shadow-md'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 hover:border-[#0A84FF]'
                }`}
              >
                <span className="text-xl font-black block">{kw} kW</span>
                <span className="text-[11px] opacity-80 block">Tulip VAWT System</span>
              </button>
            ))}
          </div>
        </div>

        {/* Calculation Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Capital Investment</span>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              ₹{(totalInvestment / 1000).toFixed(0)}k
            </p>
            <div className="text-xs text-slate-500 space-y-1 pt-1">
              <div className="flex justify-between">
                <span>Hardware Cost:</span>
                <span className="font-semibold">₹{(systemCost / 1000).toFixed(0)}k</span>
              </div>
              <div className="flex justify-between">
                <span>Turnkey Install:</span>
                <span className="font-semibold">₹{(installCost / 1000).toFixed(0)}k</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A84FF]">Annual Energy Savings</span>
            <p className="text-3xl font-black text-[#0A84FF]">
              ₹{(annualSavingsInr / 1000).toFixed(1)}k / yr
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Generates ~{annualGenKwh} kWh/year displacing commercial grid power.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Payback & 10-Yr Profit</span>
            <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
              {paybackYears} Years
            </p>
            <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
              Net 10-Year ROI Profit: ₹{(tenYearProfitInr / 100000).toFixed(2)} Lakhs
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
