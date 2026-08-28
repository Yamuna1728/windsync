import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { TulipDigitalTwin } from './components/digitaltwin/TulipDigitalTwin';
import { SmartGridFlow } from './components/smartgrid/SmartGridFlow';
import { IoTMonitoringPage } from './pages/IoTMonitoringPage';
import { TurbinePage } from './pages/TurbinePage';
import { BatteryPage } from './pages/BatteryPage';
import { SolarPage } from './pages/SolarPage';
import { MultiPlantPage } from './pages/MultiPlantPage';
import { CopilotPage } from './pages/CopilotPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ReportsPage } from './pages/ReportsPage';
import { CostRoiPage } from './pages/CostRoiPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { UniversityPage } from './pages/UniversityPage';
import { BusinessModules } from './pages/BusinessModules';
import { GreenSpacePage } from './pages/GreenSpacePage';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'digital-twin':
        return <TulipDigitalTwin />;
      case 'iot-live':
        return <IoTMonitoringPage />;
      case 'smart-grid':
        return <SmartGridFlow />;
      case 'turbine':
        return <TurbinePage />;
      case 'battery':
        return <BatteryPage />;
      case 'solar':
        return <SolarPage />;
      case 'multi-plant':
        return <MultiPlantPage />;
      case 'copilot':
        return <CopilotPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'cost-calc':
      case 'roi-calc':
        return <CostRoiPage />;
      case 'simulator':
        return <SimulatorPage />;
      case 'marketplace':
        return <MarketplacePage />;
      case 'university':
        return <UniversityPage />;

      case 'greenspace':
        return <GreenSpacePage />;

      default:
        return <BusinessModules moduleType={activeTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-1 overflow-hidden max-w-7xl w-full mx-auto">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto h-[calc(100vh-4rem)]">
          {renderTab()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
