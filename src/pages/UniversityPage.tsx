import React from 'react';
import { GraduationCap, PlayCircle, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { universityLessons } from '../data/mockData';

export const UniversityPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              WindSync Academy & Learning University
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Master Vertical Axis Wind Turbines, LiFePO4 BMS, ESP32 Modbus calibration & PMG maintenance
          </p>
        </div>

        <span className="px-4 py-2 bg-blue-50 dark:bg-blue-950/60 rounded-xl border border-blue-200 dark:border-blue-800 text-xs text-[#0A84FF] font-bold">
          4 Masterclass Modules
        </span>
      </div>

      {/* Video / Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {universityLessons.map((les) => (
          <div
            key={les.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-900 group cursor-pointer">
                <img
                  src={les.thumbnailUrl}
                  alt={les.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <PlayCircle className="w-12 h-12 text-white opacity-90 group-hover:scale-110 transition-transform" />
                </div>
                <span className="absolute bottom-3 left-3 px-2.5 py-0.5 text-[10px] font-bold rounded bg-black/80 text-white flex items-center space-x-1">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{les.durationMinutes} mins</span>
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-0.5 text-[10px] font-bold rounded bg-[#0A84FF] text-white">
                  {les.level}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {les.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                  {les.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {les.description}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                    Key Takeaways:
                  </span>
                  {les.keyTakeaways.map((kt, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{kt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-[#0A84FF] hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all">
                Watch Tutorial Video
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
