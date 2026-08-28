export type Role = 'admin' | 'plant_manager' | 'technician' | 'msme_owner';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  companyName: string;
  udyamRegistration: string;
  gstin: string;
  phone: string;
  city: string;
  avatarUrl: string;
  plantId: string;
}

export interface Plant {
  id: string;
  name: string;
  company: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
  capacityKw: number;
  vawtCount: number;
  solarKw: number;
  batteryKwh: number;
  status: 'optimal' | 'warning' | 'critical' | 'offline';
  todayGenKwh: number;
  monthlySavingsInr: number;
  managerName: string;
  managerPhone: string;
}

export interface IoTLiveData {
  timestamp: string;
  windSpeed: number; // m/s
  rpm: number;
  voltage: number; // V
  current: number; // A
  power: number; // W
  frequency: number; // Hz
  batterySoc: number; // %
  batterySoh: number; // %
  batteryTemp: number; // °C
  batteryVoltage: number; // V
  ambientTemp: number; // °C
  humidity: number; // %
  solarOutput: number; // W
  solarIrradiance: number; // W/m²
  panelTemp: number; // °C
  gridPowerImport: number; // W
  gridPowerExport: number; // W
  factoryLoad: number; // W
  carbonSavedKg: number;
  dailySavingsInr: number;
  systemMode: 'simulation' | 'live';
  esp32Status: 'connected' | 'reconnecting' | 'offline';
  mqttStatus: 'connected' | 'idle';
}

export interface HistoricalEnergyLog {
  id: string;
  timestamp: string;
  date: string;
  windGenKwh: number;
  solarGenKwh: number;
  gridImportKwh: number;
  factoryConsumptionKwh: number;
  avgWindSpeed: number;
  avgRpm: number;
  peakPowerKw: number;
  batterySocAvg: number;
  savingsInr: number;
  co2OffsetKg: number;
}

export interface BatteryPassport {
  serialNumber: string;
  manufacturer: string;
  chemistry: 'LiFePO4';
  installedDate: string;
  nominalCapacityKwh: number;
  nominalVoltageV: number;
  cycleCount: number;
  sohPercentage: number;
  estimatedRemainingCycles: number;
  estimatedEolYears: number;
  healthGrade: 'A+' | 'A' | 'B' | 'C' | 'Requires Service';
  recyclingPartner: string;
  carbonFootprintMfgKg: number;
}

export interface Device {
  id: string;
  name: string;
  type: 'esp32' | 'pmg_generator' | 'charge_controller' | 'inverter' | 'smart_meter' | 'vawt_rotor';
  plantId: string;
  firmwareVersion: string;
  ipAddress: string;
  macAddress: string;
  status: 'online' | 'warning' | 'offline';
  lastPing: string;
  batteryLevel?: number;
  signalStrengthDbm: number;
}

export interface Alert {
  id: string;
  timestamp: string;
  severity: 'critical' | 'warning' | 'info';
  category: 'High Wind' | 'Battery Low' | 'SOH Low' | 'High Temperature' | 'Maintenance Due' | 'Sensor Offline' | 'Voltage Drop' | 'Communication Lost';
  title: string;
  description: string;
  plantName: string;
  resolved: boolean;
  actionRequired: string;
}

export interface Customer {
  id: string;
  name: string;
  companyName: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  industryType: 'Textiles' | 'Auto Engineering' | 'Food Processing' | 'Pharma' | 'Foundry' | 'Plastics';
  installedCapacityKw: number;
  contractType: 'Annual AMC' | 'Standard Warranty' | 'Turnkey Build';
  activeSince: string;
  status: 'Active' | 'Under Maintenance' | 'Pending Renewal';
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  category: 'Tulip VAWT' | 'LiFePO4 Battery' | 'Smart Inverter' | 'IoT Controller' | 'AMC & Service' | 'Spare Parts';
  capacityKw?: number;
  priceInr: number;
  rating: number;
  reviewsCount: number;
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
  image: string;
}

export interface UniversityLesson {
  id: string;
  title: string;
  category: 'Wind Energy Basics' | 'VAWT Working' | 'Battery Management' | 'IoT Basics' | 'Maintenance Videos';
  durationMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnailUrl: string;
  videoUrl?: string;
  description: string;
  keyTakeaways: string[];
}

export interface DocumentItem {
  id: string;
  title: string;
  category: 'Single Line Diagram' | 'Sensor Specifications' | 'CAD Specs' | 'Warranty Certificate' | 'ESG Compliance' | 'Tax Invoice';
  fileType: 'PDF' | 'DWG' | 'ZIP' | 'DOCX';
  fileSizeMb: number;
  uploadedDate: string;
  version: string;
}

export interface PaymentInvoice {
  id: string;
  invoiceNo: string;
  customerName: string;
  companyName: string;
  amountInr: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
  paidDate?: string;
  description: string;
}
