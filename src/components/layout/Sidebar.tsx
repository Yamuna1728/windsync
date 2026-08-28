import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Radio,
  Wind,
  BatteryCharging,
  Sun,
  Zap,
  HardDrive,
  Building2,
  Boxes,
  Bot,
  BrainCircuit,
  CloudSun,
  Activity,
  BarChart3,
  FileSpreadsheet,
  Calculator,
  TrendingUp,
  Leaf,
  Globe2,
  Users,
  CreditCard,
  Bell,
  FileText,
  ShieldCheck,
  Wrench,
  User,
  Settings,
  ShoppingBag,
  GraduationCap,
  Sliders
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const menuSections = [
    {
      title: "Core Monitoring",
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'digital-twin', label: 'Digital Twin', icon: Cpu },
        { id: 'iot-live', label: 'IoT Live Stream', icon: Radio },
        { id: 'smart-grid', label: 'Smart Grid Flow', icon: Zap },
      ]
    },
    {
      title: "Energy Hardware",
      items: [
        { id: 'turbine', label: 'Tulip Wind Turbine', icon: Wind },
        { id: 'battery', label: 'LiFePO4 Storage', icon: BatteryCharging },
        { id: 'solar', label: 'Solar PV Array', icon: Sun },
        { id: 'greenspace', label: 'GreenSpace', icon: Leaf },
        { id: 'multi-plant', label: 'Multi-Plant Hub', icon: Building2 },
        { id: 'devices', label: 'Device Registry', icon: HardDrive },
        { id: 'assets', label: 'Asset Management', icon: Boxes },
      ]
    },
    {
      title: "AI & Intelligence",
      items: [
        { id: 'copilot', label: 'AI Copilot', icon: Bot, badge: 'Gemini' },
        { id: 'ai-insights', label: 'AI Insights', icon: BrainCircuit },
        { id: 'weather', label: 'Weather Forecast', icon: CloudSun },
        { id: 'predictive', label: 'Predictive Health', icon: Activity },
      ]
    },
    {
      title: "Calculators & Analytics",
      items: [
        { id: 'analytics', label: 'Analytics & Logs', icon: BarChart3 },
        { id: 'reports', label: 'Reports Export', icon: FileSpreadsheet },
        { id: 'cost-calc', label: 'Cost Calculator', icon: Calculator },
        { id: 'roi-calc', label: 'Financial ROI', icon: TrendingUp },
        { id: 'carbon-calc', label: 'Carbon Calculator', icon: Leaf },
        { id: 'sustainability', label: 'Sustainability ESG', icon: Globe2 },
        { id: 'simulator', label: 'WindSync Simulator', icon: Sliders, badge: 'Live' },
      ]
    },
    {
      title: "Business & Hub",
      items: [
        { id: 'customers', label: 'Customers CRM', icon: Users },
        { id: 'payments', label: 'Invoices & Billing', icon: CreditCard },
        { id: 'notifications', label: 'Alerts & Logs', icon: Bell },
        { id: 'documents', label: 'Doc Repository', icon: FileText },
        { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
        { id: 'university', label: 'WindSync Univ', icon: GraduationCap },
      ]
    },
    {
      title: "Administration",
      items: [
        { id: 'technician', label: 'Technician Portal', icon: Wrench },
        { id: 'admin', label: 'Admin Panel', icon: ShieldCheck },
        { id: 'profile', label: 'User Profile', icon: User },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col h-[calc(100vh-4rem)] overflow-y-auto shrink-0 select-none">
      <div className="p-4 space-y-6">
        {menuSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
              {section.title}
            </h3>
            <div className="mt-2 space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-[#F8FAFC] shadow-md shadow-blue-600/30'
                        : 'text-[#94A3B8] hover:bg-slate-800/80 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`px-1.5 py-0.5 text-[9px] font-extrabold rounded-full ${
                        isActive
                          ? 'bg-[#DBEAFE] text-[#2563EB]'
                          : 'bg-[#10B981] text-[#F8FAFC]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
