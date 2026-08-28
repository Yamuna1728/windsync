import {
  UserProfile,
  Plant,
  IoTLiveData,
  HistoricalEnergyLog,
  BatteryPassport,
  Device,
  Alert,
  Customer,
  MarketplaceProduct,
  UniversityLesson,
  DocumentItem,
  PaymentInvoice
} from '../types';

export const currentUser: UserProfile = {
  id: 'usr-001',
  name: 'Arun Kumar',
  email: 'arun.kumar@shreeindustries.co.in',
  role: 'msme_owner',
  companyName: 'Shree Industries Pvt Ltd',
  udyamRegistration: 'UDYAM-TN-03-0048291',
  gstin: '33AABCS1429B1Z5',
  phone: '+91 98401 23456',
  city: 'Chennai',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  plantId: 'plant-01'
};

export const samplePlants: Plant[] = [
  {
    id: 'plant-01',
    name: 'Shree Industrial Unit-1',
    company: 'Shree Industries Pvt Ltd',
    city: 'Chennai',
    address: 'Plot 42, Ambattur Industrial Estate, Chennai, Tamil Nadu 600058',
    latitude: 13.0827,
    longitude: 80.2707,
    capacityKw: 15,
    vawtCount: 3,
    solarKw: 6,
    batteryKwh: 20,
    status: 'optimal',
    todayGenKwh: 48.6,
    monthlySavingsInr: 38450,
    managerName: 'Arun Kumar',
    managerPhone: '+91 98401 23456'
  },
  {
    id: 'plant-02',
    name: 'Sai Precision Hub',
    company: 'Sai Engineering Works',
    city: 'Coimbatore',
    address: '108, Peelamedu Industrial Zone, Coimbatore, Tamil Nadu 641004',
    latitude: 11.0168,
    longitude: 76.9558,
    capacityKw: 25,
    vawtCount: 5,
    solarKw: 10,
    batteryKwh: 30,
    status: 'optimal',
    todayGenKwh: 79.2,
    monthlySavingsInr: 61200,
    managerName: 'Priya Sharma',
    managerPhone: '+91 94432 98765'
  },
  {
    id: 'plant-03',
    name: 'Sri Lakshmi Weaving Mill',
    company: 'Sri Lakshmi Textiles',
    city: 'Madurai',
    address: 'Ring Road Industrial Cluster, Madurai, Tamil Nadu 625008',
    latitude: 9.9252,
    longitude: 78.1198,
    capacityKw: 30,
    vawtCount: 6,
    solarKw: 12,
    batteryKwh: 40,
    status: 'warning',
    todayGenKwh: 92.1,
    monthlySavingsInr: 74500,
    managerName: 'Rahul Verma',
    managerPhone: '+91 98940 11223'
  },
  {
    id: 'plant-04',
    name: 'Green Agro Cold Storage',
    company: 'Green Agro Foods',
    city: 'Bengaluru',
    address: 'Peenya 3rd Phase, Bengaluru, Karnataka 560058',
    latitude: 12.9716,
    longitude: 77.5946,
    capacityKw: 20,
    vawtCount: 4,
    solarKw: 8,
    batteryKwh: 25,
    status: 'optimal',
    todayGenKwh: 64.5,
    monthlySavingsInr: 52100,
    managerName: 'Ananya Iyer',
    managerPhone: '+91 99001 55443'
  },
  {
    id: 'plant-05',
    name: 'Reddy Plastics & Tooling',
    company: 'Reddy Polymer Tech',
    city: 'Hyderabad',
    address: 'Balanagar Industrial Area, Hyderabad, Telangana 500037',
    latitude: 17.3850,
    longitude: 78.4867,
    capacityKw: 18,
    vawtCount: 3,
    solarKw: 9,
    batteryKwh: 20,
    status: 'optimal',
    todayGenKwh: 57.3,
    monthlySavingsInr: 44200,
    managerName: 'Suresh Reddy',
    managerPhone: '+91 98490 88776'
  },
  {
    id: 'plant-06',
    name: 'Deccan Auto Components',
    company: 'Deccan Auto Ltd',
    city: 'Pune',
    address: 'MIDC Bhosari, Pune, Maharashtra 411026',
    latitude: 18.5204,
    longitude: 73.8567,
    capacityKw: 35,
    vawtCount: 7,
    solarKw: 14,
    batteryKwh: 50,
    status: 'optimal',
    todayGenKwh: 112.8,
    monthlySavingsInr: 89000,
    managerName: 'Vikram Patel',
    managerPhone: '+91 98220 33445'
  },
  {
    id: 'plant-07',
    name: 'Gujarat Solar-Wind Hybrid Works',
    company: 'Sabarmati Tech',
    city: 'Ahmedabad',
    address: 'GIDC Vatva, Ahmedabad, Gujarat 382445',
    latitude: 23.0225,
    longitude: 72.5714,
    capacityKw: 22,
    vawtCount: 4,
    solarKw: 10,
    batteryKwh: 30,
    status: 'optimal',
    todayGenKwh: 71.4,
    monthlySavingsInr: 58900,
    managerName: 'Ketan Shah',
    managerPhone: '+91 98795 66778'
  },
  {
    id: 'plant-08',
    name: 'Malabar Seafood Freezers',
    company: 'Kochi Marine Exporters',
    city: 'Kochi',
    address: 'Willingdon Island Tech Zone, Kochi, Kerala 682003',
    latitude: 9.9312,
    longitude: 76.2673,
    capacityKw: 16,
    vawtCount: 3,
    solarKw: 7,
    batteryKwh: 20,
    status: 'optimal',
    todayGenKwh: 51.0,
    monthlySavingsInr: 41800,
    managerName: 'George Kurien',
    managerPhone: '+91 94470 22334'
  }
];

export const defaultIoTLiveData: IoTLiveData = {
  timestamp: new Date().toISOString(),
  windSpeed: 6.8,
  rpm: 284,
  voltage: 51.2,
  current: 24.5,
  power: 1254, // Watts
  frequency: 50.1,
  batterySoc: 82.4,
  batterySoh: 96.8,
  batteryTemp: 29.5,
  batteryVoltage: 52.8,
  ambientTemp: 31.2,
  humidity: 64,
  solarOutput: 840,
  solarIrradiance: 720,
  panelTemp: 42.1,
  gridPowerImport: 180,
  gridPowerExport: 0,
  factoryLoad: 1914,
  carbonSavedKg: 14.8,
  dailySavingsInr: 685,
  systemMode: 'simulation',
  esp32Status: 'connected',
  mqttStatus: 'connected'
};

export const batteryPassportData: BatteryPassport = {
  serialNumber: 'WS-LFP-48V200AH-20250819',
  manufacturer: 'WindSync Energy Storage Solutions Pvt Ltd, Chennai',
  chemistry: 'LiFePO4',
  installedDate: '2025-02-15',
  nominalCapacityKwh: 20,
  nominalVoltageV: 51.2,
  cycleCount: 482,
  sohPercentage: 96.8,
  estimatedRemainingCycles: 3518,
  estimatedEolYears: 9.6,
  healthGrade: 'A+',
  recyclingPartner: 'Attero Recycling India / Exigo Recycling Pvt Ltd',
  carbonFootprintMfgKg: 420
};

// Generate 365 days of energy logs for 1 year
export function generateOneYearEnergyLogs(): HistoricalEnergyLog[] {
  const logs: HistoricalEnergyLog[] = [];
  const now = new Date();
  
  for (let i = 365; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = d.toISOString().split('T')[0];
    const month = d.getMonth(); // 0 to 11
    
    // Seasonal variation in India (higher wind in May-Sept monsoon, higher solar in Feb-May)
    const isMonsoon = month >= 4 && month <= 8;
    const baseWind = isMonsoon ? 7.5 : 4.8;
    const windSpeed = parseFloat((baseWind + (Math.sin(i * 0.1) * 1.5) + (Math.random() * 1.2)).toFixed(1));
    const windGen = parseFloat((windSpeed * 5.2 + Math.random() * 4).toFixed(1));
    
    const baseSolar = month >= 1 && month <= 4 ? 22 : 16;
    const solarGen = parseFloat((baseSolar + (Math.cos(i * 0.05) * 4) + (Math.random() * 3)).toFixed(1));
    
    const factoryConsumption = parseFloat((45 + Math.random() * 20).toFixed(1));
    const totalRenewable = windGen + solarGen;
    const gridImport = parseFloat(Math.max(0, factoryConsumption - totalRenewable).toFixed(1));
    
    const co2Offset = parseFloat((totalRenewable * 0.82).toFixed(1)); // 0.82 kg CO2 per kWh grid displacement in India
    const savings = Math.round(totalRenewable * 8.5); // ₹8.5 per kWh avg commercial tariff in India
    
    logs.push({
      id: `log-${i}`,
      timestamp: d.toISOString(),
      date: dateStr,
      windGenKwh: windGen,
      solarGenKwh: solarGen,
      gridImportKwh: gridImport,
      factoryConsumptionKwh: factoryConsumption,
      avgWindSpeed: windSpeed,
      avgRpm: Math.round(windSpeed * 42),
      peakPowerKw: parseFloat(((windGen + solarGen) / 8).toFixed(1)),
      batterySocAvg: Math.round(75 + Math.sin(i) * 15),
      savingsInr: savings,
      co2OffsetKg: co2Offset
    });
  }
  return logs;
}

// Generate 10,000+ IoT sensor telemetry records for deep analytics
export function generate10kTelemetryRecords(): IoTLiveData[] {
  const records: IoTLiveData[] = [];
  const baseTime = new Date('2025-01-01T00:00:00Z').getTime();
  const stepMs = 5 * 60 * 1000; // 5 minute intervals -> 10,512 records in a year

  for (let i = 0; i < 10200; i++) {
    const t = new Date(baseTime + i * stepMs);
    const hour = t.getUTCHours();
    
    // Day night solar cycle
    const isDay = hour >= 6 && hour <= 18;
    const solarIrradiance = isDay ? Math.max(0, Math.sin((hour - 6) / 12 * Math.PI) * 950 + (Math.random() * 50 - 25)) : 0;
    const solarOutput = Math.round(solarIrradiance * 1.2);
    
    // Wind gusts pattern
    const windSpeed = parseFloat((5.5 + Math.sin(i * 0.02) * 3.2 + Math.cos(i * 0.005) * 1.5 + (Math.random() * 0.8 - 0.4)).toFixed(1));
    const rpm = Math.max(0, Math.round(windSpeed * 41 + (Math.random() * 20 - 10)));
    const power = Math.max(0, Math.round(Math.pow(windSpeed, 2.7) * 4.2));
    const voltage = parseFloat((48 + (power / 100) * 0.2 + (Math.random() * 0.4 - 0.2)).toFixed(1));
    const current = parseFloat((power / (voltage || 48)).toFixed(1));
    const batterySoc = Math.min(100, Math.max(20, Math.round(80 + Math.sin(i * 0.01) * 18)));
    
    records.push({
      timestamp: t.toISOString(),
      windSpeed: Math.max(0, windSpeed),
      rpm,
      voltage,
      current,
      power,
      frequency: parseFloat((50 + (Math.random() * 0.2 - 0.1)).toFixed(1)),
      batterySoc,
      batterySoh: parseFloat((98.5 - (i / 10200) * 3.2).toFixed(1)),
      batteryTemp: parseFloat((28 + (power / 500) + (Math.random() * 2)).toFixed(1)),
      batteryVoltage: voltage,
      ambientTemp: parseFloat((27 + Math.sin((hour - 4) / 24 * Math.PI * 2) * 6 + (Math.random() * 1)).toFixed(1)),
      humidity: Math.round(60 + Math.cos(hour / 24 * Math.PI * 2) * 15),
      solarOutput,
      solarIrradiance: Math.round(solarIrradiance),
      panelTemp: parseFloat((ambientTempFromHour(hour) + (solarIrradiance / 30)).toFixed(1)),
      gridPowerImport: Math.max(0, Math.round(2000 - power - solarOutput)),
      gridPowerExport: Math.max(0, Math.round((power + solarOutput) - 2000)),
      factoryLoad: 2000,
      carbonSavedKg: parseFloat(((power + solarOutput) * 0.00082).toFixed(2)),
      dailySavingsInr: Math.round(((power + solarOutput) / 1000) * 8.5),
      systemMode: 'simulation',
      esp32Status: 'connected',
      mqttStatus: 'connected'
    });
  }
  return records;
}

function ambientTempFromHour(hour: number): number {
  return 27 + Math.sin((hour - 4) / 24 * Math.PI * 2) * 6;
}

export const sampleDevices: Device[] = [
  {
    id: 'esp-01',
    name: 'ESP32 Main Energy Node',
    type: 'esp32',
    plantId: 'plant-01',
    firmwareVersion: 'v2.4.1-wind-esp32s3',
    ipAddress: '192.168.1.104',
    macAddress: '84:0D:8E:2F:11:0A',
    status: 'online',
    lastPing: '2 sec ago',
    signalStrengthDbm: -62
  },
  {
    id: 'pmg-01',
    name: 'Tulip VAWT PMG Generator #1',
    type: 'pmg_generator',
    plantId: 'plant-01',
    firmwareVersion: 'v1.1-hardware-rev3',
    ipAddress: '192.168.1.110',
    macAddress: '84:0D:8E:2F:11:1B',
    status: 'online',
    lastPing: '2 sec ago',
    signalStrengthDbm: -68
  },
  {
    id: 'cc-01',
    name: 'Smart MPPT Charge Controller 48V',
    type: 'charge_controller',
    plantId: 'plant-01',
    firmwareVersion: 'v3.0.2',
    ipAddress: '192.168.1.115',
    macAddress: '84:0D:8E:2F:11:2C',
    status: 'online',
    lastPing: '2 sec ago',
    signalStrengthDbm: -58
  },
  {
    id: 'inv-01',
    name: 'Hybrid Microinverter 10kW',
    type: 'inverter',
    plantId: 'plant-01',
    firmwareVersion: 'v4.1.0-ind',
    ipAddress: '192.168.1.120',
    macAddress: '84:0D:8E:2F:11:3D',
    status: 'online',
    lastPing: '2 sec ago',
    signalStrengthDbm: -60
  },
  {
    id: 'meter-01',
    name: 'Bi-Directional Smart Meter',
    type: 'smart_meter',
    plantId: 'plant-01',
    firmwareVersion: 'v2.0.1-tnedb',
    ipAddress: '192.168.1.125',
    macAddress: '84:0D:8E:2F:11:4E',
    status: 'online',
    lastPing: '2 sec ago',
    signalStrengthDbm: -65
  }
];

export const sampleAlerts: Alert[] = [
  {
    id: 'alt-01',
    timestamp: '2026-07-29T08:45:00Z',
    severity: 'warning',
    category: 'High Temperature',
    title: 'Inverter Panel Temperature Elevated',
    description: 'Solar panel temperature reached 42.1°C at Ambattur Unit-1 during peak noon irradiance.',
    plantName: 'Shree Industrial Unit-1',
    resolved: false,
    actionRequired: 'Inspect passive heat sink fans and ensure thermal paste integrity.'
  },
  {
    id: 'alt-02',
    timestamp: '2026-07-29T07:12:00Z',
    severity: 'info',
    category: 'High Wind',
    title: 'High Wind Speed Gust Detected',
    description: 'Wind speed spiked to 12.4 m/s in Peelamedu Hub, Coimbatore. VAWT active speed damping engaged smoothly.',
    plantName: 'Sai Precision Hub',
    resolved: true,
    actionRequired: 'Automatic rpm limitation activated. No manual action needed.'
  },
  {
    id: 'alt-03',
    timestamp: '2026-07-28T18:30:00Z',
    severity: 'warning',
    category: 'Maintenance Due',
    title: '6-Month Bearing Lubrication Recommended',
    description: 'Predictive acoustic model indicates minor harmonic vibration on Turbine #2 rotor bearings.',
    plantName: 'Sri Lakshmi Weaving Mill',
    resolved: false,
    actionRequired: 'Schedule technician visit for NLGI Grade 2 synthetic grease application.'
  }
];

export const sampleCustomers: Customer[] = [
  {
    id: 'cust-01',
    name: 'Arun Kumar',
    companyName: 'Shree Industries Pvt Ltd',
    city: 'Chennai',
    address: 'Ambattur Industrial Estate, Chennai 600058',
    phone: '+91 98401 23456',
    email: 'arun@shreeindustries.co.in',
    industryType: 'Auto Engineering',
    installedCapacityKw: 15,
    contractType: 'Annual AMC',
    activeSince: '2024-03-10',
    status: 'Active'
  },
  {
    id: 'cust-02',
    name: 'Priya Sharma',
    companyName: 'Sai Engineering Works',
    city: 'Coimbatore',
    address: 'Peelamedu Industrial Area, Coimbatore 641004',
    phone: '+91 94432 98765',
    email: 'priya@saiengineering.in',
    industryType: 'Foundry',
    installedCapacityKw: 25,
    contractType: 'Annual AMC',
    activeSince: '2023-11-15',
    status: 'Active'
  },
  {
    id: 'cust-03',
    name: 'Rahul Verma',
    companyName: 'Sri Lakshmi Textiles',
    city: 'Madurai',
    address: 'Ring Road Textile Zone, Madurai 625008',
    phone: '+91 98940 11223',
    email: 'rahul@lakshmitextiles.com',
    industryType: 'Textiles',
    installedCapacityKw: 30,
    contractType: 'Turnkey Build',
    activeSince: '2024-01-20',
    status: 'Under Maintenance'
  },
  {
    id: 'cust-04',
    name: 'Ananya Iyer',
    companyName: 'Green Agro Foods',
    city: 'Bengaluru',
    address: 'Peenya Industrial Area, Bengaluru 560058',
    phone: '+91 99001 55443',
    email: 'ananya@greenagro.co.in',
    industryType: 'Food Processing',
    installedCapacityKw: 20,
    contractType: 'Annual AMC',
    activeSince: '2024-05-02',
    status: 'Active'
  },
  {
    id: 'cust-05',
    name: 'Suresh Reddy',
    companyName: 'Reddy Polymer Tech',
    city: 'Hyderabad',
    address: 'Balanagar Industrial Cluster, Hyderabad 500037',
    phone: '+91 98490 88776',
    email: 'suresh@reddypolymers.in',
    industryType: 'Plastics',
    installedCapacityKw: 18,
    contractType: 'Standard Warranty',
    activeSince: '2024-08-12',
    status: 'Active'
  }
];

export const marketplaceProducts: MarketplaceProduct[] = [
  {
    id: 'prod-01',
    name: 'WindSync Tulip VAWT 3kW Master Kit',
    category: 'Tulip VAWT',
    capacityKw: 3,
    priceInr: 185000,
    rating: 4.9,
    reviewsCount: 38,
    description: 'Omnidirectional Tulip-inspired Vertical Axis Wind Turbine engineered for low wind speeds (cut-in 1.8 m/s). Silent operation (<35dB) ideal for MSME roof installs.',
    specs: {
      'Rated Power': '3,000 W @ 11 m/s',
      'Cut-in Wind Speed': '1.8 m/s',
      'Rotor Diameter': '1.6 meters',
      'Overall Height': '2.4 meters',
      'Generator': 'Permanent Magnet Synchronous (PMG)',
      'Blade Material': 'Recycled Aerograde Fiber Composite'
    },
    inStock: true,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prod-02',
    name: 'WindSync Tulip VAWT 5kW Commercial Edition',
    category: 'Tulip VAWT',
    capacityKw: 5,
    priceInr: 285000,
    rating: 4.95,
    reviewsCount: 52,
    description: 'High-yield 5kW VAWT designed for factory roofs with dual PMG coils and integrated ESP32 telemetry module.',
    specs: {
      'Rated Power': '5,000 W @ 11.5 m/s',
      'Cut-in Wind Speed': '1.6 m/s',
      'Rotor Diameter': '2.1 meters',
      'Height': '3.1 meters',
      'Noise Level': '<32 dB'
    },
    inStock: true,
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prod-03',
    name: 'WindSync Smart LiFePO4 48V 200Ah Pack (10kWh)',
    category: 'LiFePO4 Battery',
    priceInr: 145000,
    rating: 4.88,
    reviewsCount: 41,
    description: 'High grade 6,000+ cycle LiFePO4 battery pack with cloud-connected BMS, active cell balancing, and Battery Passport tracking.',
    specs: {
      'Capacity': '10.24 kWh (48V 200Ah)',
      'Chemistry': 'Lithium Iron Phosphate (LiFePO4)',
      'BMS Protocol': 'RS485 / CAN / WiFi ESP32',
      'Cycle Life': '>6000 cycles @ 80% DOD',
      'Warranty': '7 Years Manufacturer Warranty'
    },
    inStock: true,
    image: 'https://images.unsplash.com/photo-1558441719-678280814955?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prod-04',
    name: 'WindSync ESP32 Hybrid IoT Smart Controller',
    category: 'IoT Controller',
    priceInr: 18500,
    rating: 4.92,
    reviewsCount: 67,
    description: 'Industrial ESP32 gateway module with dual RS485 Modbus, Hall sensor inputs, 4G SIM backup, and native MQTT integration.',
    specs: {
      'Processor': 'Dual-Core ESP32-S3 240MHz',
      'Cellular': 'Quectel 4G LTE-M / NB-IoT',
      'Protocols': 'MQTT, HTTP REST, Modbus-RTU',
      'Inputs': '4x Voltage (0-100V), 4x Current (CT 0-100A), 2x Pulse RPM'
    },
    inStock: true,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'prod-05',
    name: 'Annual Preventive Maintenance (AMC) Package',
    category: 'AMC & Service',
    priceInr: 12000,
    rating: 4.96,
    reviewsCount: 110,
    description: 'Comprehensive 1-year annual contract covering quarterly physical rotor inspections, synthetic grease replacement, BMS diagnostics, and 24x7 emergency callout.',
    specs: {
      'Visits': '4 Quarterly On-site Servicing Visits',
      'Parts Discount': '15% Off Spare Parts',
      'SLA Response': 'Within 24 Hours in South & West India'
    },
    inStock: true,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600'
  }
];

export const universityLessons: UniversityLesson[] = [
  {
    id: 'les-01',
    title: 'Understanding Vertical Axis Wind Turbines (VAWT)',
    category: 'VAWT Working',
    durationMinutes: 12,
    level: 'Beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=500',
    description: 'Learn why Tulip-inspired vertical turbines harvest urban turbulent winds far more efficiently than traditional 3-blade horizontal wind turbines.',
    keyTakeaways: [
      'Omnidirectional wind capture eliminates yaw motor mechanics',
      'Cut-in wind speeds as low as 1.8 m/s',
      'Acoustic insulation advantages for MSME factory rooftops'
    ]
  },
  {
    id: 'les-02',
    title: 'LiFePO4 Battery Chemistry & Cell Balancing',
    category: 'Battery Management',
    durationMinutes: 18,
    level: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558441719-678280814955?auto=format&fit=crop&q=80&w=500',
    description: 'In-depth analysis of Lithium Iron Phosphate safety profile, thermal runaway resistance, State of Health calculation, and cell balancing.',
    keyTakeaways: [
      'Why LiFePO4 lasts 6000+ cycles vs 1500 in NMC',
      'Thermal stability up to 60°C ambient Indian climate',
      'Reading BMS registers via Modbus RS485'
    ]
  },
  {
    id: 'les-03',
    title: 'ESP32 IoT Controller Calibration & MQTT Setup',
    category: 'IoT Basics',
    durationMinutes: 24,
    level: 'Advanced',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=500',
    description: 'Step-by-step tutorial on wiring ACS712 current sensors, voltage dividers, and Hall effect sensors to ESP32 microcontrollers.',
    keyTakeaways: [
      'Filtering sensor noise using moving average buffers',
      'Publishing telemetry to WindSync MQTT brokers',
      'Handling power loss with ESP32 NVS non-volatile flash'
    ]
  },
  {
    id: 'les-04',
    title: 'Rotor Lubrication & Vibration Inspection Guide',
    category: 'Maintenance Videos',
    durationMinutes: 15,
    level: 'Intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=500',
    description: 'Technician guide for applying NLGI Grade 2 synthetic grease and checking torque specifications on PMG mounting bolts.',
    keyTakeaways: [
      'Torque specs for M12 high-tensile rotor flange bolts',
      'Acoustic resonance diagnosis using mobile vibration analyzer',
      'Preventive grease change intervals'
    ]
  }
];

export const sampleDocuments: DocumentItem[] = [
  {
    id: 'doc-01',
    title: 'WindSync Tulip VAWT 3kW - Single Line Diagram (SLD)',
    category: 'Single Line Diagram',
    fileType: 'PDF',
    fileSizeMb: 2.4,
    uploadedDate: '2025-01-10',
    version: 'v2.1'
  },
  {
    id: 'doc-02',
    title: 'ESP32 Energy Node - Sensor Specification Sheet',
    category: 'Sensor Specifications',
    fileType: 'PDF',
    fileSizeMb: 1.8,
    uploadedDate: '2025-02-04',
    version: 'v1.4'
  },
  {
    id: 'doc-03',
    title: 'Tulip VAWT Rotor Aerodynamic CAD Specification',
    category: 'CAD Specs',
    fileType: 'DWG',
    fileSizeMb: 14.2,
    uploadedDate: '2024-11-20',
    version: 'v3.0'
  },
  {
    id: 'doc-04',
    title: '7-Year LiFePO4 Battery Pack Warranty Certificate',
    category: 'Warranty Certificate',
    fileType: 'PDF',
    fileSizeMb: 0.9,
    uploadedDate: '2025-02-15',
    version: 'v1.0'
  },
  {
    id: 'doc-05',
    title: 'Indian MSME ESG & Carbon Reduction Compliance Report',
    category: 'ESG Compliance',
    fileType: 'PDF',
    fileSizeMb: 3.1,
    uploadedDate: '2026-03-31',
    version: 'FY2025-26'
  }
];

export const sampleInvoices: PaymentInvoice[] = [
  {
    id: 'inv-1001',
    invoiceNo: 'WS-INV-2026-081',
    customerName: 'Arun Kumar',
    companyName: 'Shree Industries Pvt Ltd',
    amountInr: 12000,
    status: 'Paid',
    dueDate: '2026-04-15',
    paidDate: '2026-04-10',
    description: 'Quarterly AMC Maintenance & Diagnostic Inspection'
  },
  {
    id: 'inv-1002',
    invoiceNo: 'WS-INV-2026-094',
    customerName: 'Priya Sharma',
    companyName: 'Sai Engineering Works',
    amountInr: 18500,
    status: 'Paid',
    dueDate: '2026-05-01',
    paidDate: '2026-04-28',
    description: 'ESP32 Gateway Module Upgrade & Dual Current Transformers'
  },
  {
    id: 'inv-1003',
    invoiceNo: 'WS-INV-2026-112',
    customerName: 'Rahul Verma',
    companyName: 'Sri Lakshmi Textiles',
    amountInr: 145000,
    status: 'Pending',
    dueDate: '2026-08-15',
    description: 'Expansion Pack: 10kWh LiFePO4 Smart Battery Module'
  },
  {
    id: 'inv-1004',
    invoiceNo: 'WS-INV-2026-118',
    customerName: 'Ananya Iyer',
    companyName: 'Green Agro Foods',
    amountInr: 12000,
    status: 'Paid',
    dueDate: '2026-06-30',
    paidDate: '2026-06-25',
    description: 'Annual AMC Service Renewal - Peenya Unit'
  }
];
