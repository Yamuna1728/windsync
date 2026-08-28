import React, { useState } from 'react';
import { FileSpreadsheet, Download, FileText, CheckCircle2, Calendar } from 'lucide-react';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { useApp } from '../context/AppContext';
import { generateOneYearEnergyLogs } from '../data/mockData';

export const ReportsPage: React.FC = () => {
  const { selectedPlant } = useApp();
  const [reportType, setReportType] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Annual'>('Monthly');

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`WindSync ${reportType} Energy Report`, 14, 20);
    doc.setFontSize(11);
    doc.text(`Plant: ${selectedPlant.name} (${selectedPlant.city})`, 14, 30);
    doc.text(`Company: ${selectedPlant.company}`, 14, 37);
    doc.text(`Date Generated: ${new Date().toLocaleDateString('en-IN')}`, 14, 44);
    
    doc.setFontSize(12);
    doc.text("Executive Summary:", 14, 58);
    doc.setFontSize(10);
    doc.text(`- Today Generation: ${selectedPlant.todayGenKwh} kWh`, 20, 68);
    doc.text(`- Monthly Savings: ₹${selectedPlant.monthlySavingsInr.toLocaleString('en-IN')}`, 20, 76);
    doc.text(`- Carbon Offset: ${(selectedPlant.todayGenKwh * 30 * 0.82).toFixed(1)} kg CO2`, 20, 84);
    doc.text(`- Tulip VAWT Status: Optimal PMG Generation`, 20, 92);

    doc.save(`WindSync_${reportType}_Report_${selectedPlant.city}.pdf`);
  };

  const downloadExcel = () => {
    const logs = generateOneYearEnergyLogs().slice(0, 30);
    const ws = XLSX.utils.json_to_sheet(logs);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "EnergyLogs");
    XLSX.writeFile(wb, `WindSync_${reportType}_Data.xlsx`);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Executive Energy & ESG Reports
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Generate and export downloadable PDF, Excel & CSV reports for auditors and factory boards
          </p>
        </div>

        {/* Report Type Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {(['Daily', 'Weekly', 'Monthly', 'Annual'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setReportType(t)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                reportType === t
                  ? 'bg-white dark:bg-slate-700 text-[#0A84FF] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Report Preview & Download Actions */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {reportType} Energy & Sustainability Audit
            </h3>
            <p className="text-xs text-slate-500">
              Plant: {selectedPlant.name} &bull; Generated for {selectedPlant.company}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={downloadPDF}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm transition-all flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={downloadExcel}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all flex items-center space-x-2"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Excel</span>
            </button>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-3 text-xs text-slate-800 dark:text-slate-200 font-mono">
          <p className="font-bold text-slate-900 dark:text-white">--- WINDSYNC {reportType.toUpperCase()} REPORT PREVIEW ---</p>
          <p>Plant ID: {selectedPlant.id} | Location: {selectedPlant.address}</p>
          <p>Total Renewable Yield: {selectedPlant.todayGenKwh * 30} kWh</p>
          <p>Total Commercial Tariff Saved: ₹{selectedPlant.monthlySavingsInr.toLocaleString('en-IN')}</p>
          <p>Carbon Displacement: {(selectedPlant.todayGenKwh * 30 * 0.82).toFixed(1)} kg CO2</p>
          <p>Tulip VAWT Health Grade: A+ (Zero Bearing Anomalies Detected)</p>
        </div>
      </div>

    </div>
  );
};
