import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import {
  defaultIoTLiveData,
  samplePlants,
  sampleDevices,
  sampleAlerts,
  sampleCustomers,
  marketplaceProducts,
  universityLessons,
  sampleDocuments,
  sampleInvoices,
  generateOneYearEnergyLogs,
  generate10kTelemetryRecords
} from "./src/data/mockData.js";

// Initialize Server-side Gemini API client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "PLACEHOLDER_KEY",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Memory store for simulator overrides and live data
  let currentIoTLive = { ...defaultIoTLiveData };
  const energyLogs = generateOneYearEnergyLogs();
  const iot10kRecords = generate10kTelemetryRecords();

  // REST APIs
  // 1. Live IoT Endpoint
  app.get("/api/iot/live", (req, res) => {
    // Add small random noise to simulate live ESP32 sensors
    const now = new Date();
    const noise = (Math.random() - 0.5) * 0.2;
    const liveUpdate = {
      ...currentIoTLive,
      timestamp: now.toISOString(),
      windSpeed: parseFloat(Math.max(0, currentIoTLive.windSpeed + noise).toFixed(1)),
      rpm: Math.max(0, Math.round(currentIoTLive.rpm + noise * 10)),
      power: Math.max(0, Math.round(currentIoTLive.power + noise * 40)),
      voltage: parseFloat((currentIoTLive.voltage + noise * 0.1).toFixed(1)),
      current: parseFloat((currentIoTLive.current + noise * 0.2).toFixed(1)),
    };
    res.json(liveUpdate);
  });

  // 2. Simulator Update Endpoint
  app.post("/api/simulator", (req, res) => {
    const { windSpeed, ambientTemp, batterySoc, batterySoh, solarIrradiance } = req.body;
    
    if (windSpeed !== undefined) currentIoTLive.windSpeed = Number(windSpeed);
    if (ambientTemp !== undefined) currentIoTLive.ambientTemp = Number(ambientTemp);
    if (batterySoc !== undefined) currentIoTLive.batterySoc = Number(batterySoc);
    if (batterySoh !== undefined) currentIoTLive.batterySoh = Number(batterySoh);
    if (solarIrradiance !== undefined) currentIoTLive.solarIrradiance = Number(solarIrradiance);

    // Recalculate derivative physics
    const ws = currentIoTLive.windSpeed;
    currentIoTLive.rpm = Math.round(ws * 42.5);
    currentIoTLive.power = Math.round(Math.pow(ws, 2.7) * 4.2);
    currentIoTLive.voltage = parseFloat((48 + (currentIoTLive.power / 100) * 0.2).toFixed(1));
    currentIoTLive.current = parseFloat((currentIoTLive.power / (currentIoTLive.voltage || 48)).toFixed(1));
    currentIoTLive.solarOutput = Math.round(currentIoTLive.solarIrradiance * 1.2);
    currentIoTLive.factoryLoad = 1914;
    currentIoTLive.gridPowerImport = Math.max(0, currentIoTLive.factoryLoad - currentIoTLive.power - currentIoTLive.solarOutput);
    currentIoTLive.gridPowerExport = Math.max(0, (currentIoTLive.power + currentIoTLive.solarOutput) - currentIoTLive.factoryLoad);

    res.json({ success: true, updated: currentIoTLive });
  });

  // 3. IoT History
  app.get("/api/iot/history", (req, res) => {
    const limit = Number(req.query.limit) || 100;
    res.json(iot10kRecords.slice(0, limit));
  });

  // 4. Devices
  app.get("/api/devices", (req, res) => {
    res.json(sampleDevices);
  });

  // 5. Weather Intelligence
  app.get("/api/weather", (req, res) => {
    res.json({
      location: "Chennai, Tamil Nadu (Ambattur Industrial Area)",
      currentTempC: currentIoTLive.ambientTemp,
      humidityPct: currentIoTLive.humidity,
      windSpeedMs: currentIoTLive.windSpeed,
      condition: currentIoTLive.windSpeed > 8 ? "Windy & Partially Cloudy" : "Clear & Sunny",
      forecast: [
        { day: "Today", tempC: 32, windMs: currentIoTLive.windSpeed, rainPct: 10, solarKw: 5.8 },
        { day: "Tomorrow", tempC: 33, windMs: 7.2, rainPct: 5, solarKw: 6.2 },
        { day: "Day 3", tempC: 31, windMs: 8.5, rainPct: 20, solarKw: 5.1 },
        { day: "Day 4", tempC: 30, windMs: 9.1, rainPct: 40, solarKw: 4.3 },
        { day: "Day 5", tempC: 32, windMs: 6.4, rainPct: 15, solarKw: 5.9 }
      ],
      aiChargingStrategy: "Strong wind gusts expected in 48 hours. Charge LiFePO4 battery to 95% during off-peak night tariffs (₹4.20/kWh) and maximize VAWT generation buffer during afternoon peak thermal convection."
    });
  });

  // 6. Battery Management
  app.get("/api/battery", (req, res) => {
    res.json({
      soc: currentIoTLive.batterySoc,
      soh: currentIoTLive.batterySoh,
      voltage: currentIoTLive.batteryVoltage,
      current: currentIoTLive.current,
      temperature: currentIoTLive.batteryTemp,
      cycleCount: 482,
      chemistry: "LiFePO4",
      status: currentIoTLive.batterySoc > 20 ? "Discharging cleanly to Factory Load" : "Low SOC Warning",
      remainingLifeYears: 9.6,
      endOfLifeDate: "2035-08-15",
      recyclingRecommendation: "Partnered with Attero Recycling India. Cell materials are 98.4% recyclable with zero landfill waste."
    });
  });

  // 7. Turbine
  app.get("/api/turbine", (req, res) => {
    res.json({
      model: "WindSync Tulip VAWT 3kW",
      type: "Vertical Axis Wind Turbine (Omnidirectional)",
      ratedPowerKw: 3.0,
      currentPowerW: currentIoTLive.power,
      rpm: currentIoTLive.rpm,
      windSpeedMs: currentIoTLive.windSpeed,
      cutInSpeedMs: 1.8,
      ratedSpeedMs: 11.0,
      rotorDiameterM: 1.6,
      heightM: 2.4,
      generatorStatus: currentIoTLive.rpm > 10 ? "Optimal PMG Generation" : "Idle (Below Cut-In)",
      efficiencyPct: 92.4,
      generatorTempC: parseFloat((currentIoTLive.ambientTemp + 4.2).toFixed(1))
    });
  });

  // 8. Analytics
  app.get("/api/analytics", (req, res) => {
    res.json({
      historical365Days: energyLogs,
      summary: {
        totalYearlyGenKwh: 18420,
        totalSavingsInr: 156570,
        totalCo2SavedKg: 15104,
        avgGridDependencyPct: 24.8,
        vawtEfficiencyAvg: 91.8
      }
    });
  });

  // 9. Alerts
  app.get("/api/alerts", (req, res) => {
    res.json(sampleAlerts);
  });

  // 10. Cost & ROI Calculator
  app.get("/api/cost-roi", (req, res) => {
    const capacities = [1, 2, 3, 5];
    const calculations = capacities.map((kw) => {
      const systemCost = kw * 60000;
      const installationCost = kw * 8000;
      const totalInvestment = systemCost + installationCost;
      const annualGenKwh = kw * 1460; // ~4 kWh per day per kW
      const annualSavingsInr = Math.round(annualGenKwh * 8.5); // ₹8.5/kWh tariff
      const paybackYears = parseFloat((totalInvestment / annualSavingsInr).toFixed(1));
      const tenYearRoiPct = Math.round(((annualSavingsInr * 10 - totalInvestment) / totalInvestment) * 100);

      return {
        capacityKw: kw,
        systemCostInr: systemCost,
        installationCostInr: installationCost,
        totalInvestmentInr: totalInvestment,
        annualGenKwh,
        annualSavingsInr,
        paybackYears,
        tenYearRoiPct
      };
    });
    res.json(calculations);
  });

  // 11. Plants
  app.get("/api/plants", (req, res) => {
    res.json(samplePlants);
  });

  // 12. Marketplace
  app.get("/api/marketplace", (req, res) => {
    res.json(marketplaceProducts);
  });

  // 13. University
  app.get("/api/university", (req, res) => {
    res.json(universityLessons);
  });

  // 14. Customers
  app.get("/api/customers", (req, res) => {
    res.json(sampleCustomers);
  });

  // 15. Documents
  app.get("/api/documents", (req, res) => {
    res.json(sampleDocuments);
  });

  // 16. Payments
  app.get("/api/payments", (req, res) => {
    res.json(sampleInvoices);
  });

  // 17. AI Copilot (Powered by Gemini API)
  app.post("/api/copilot", async (req, res) => {
    const { question, context } = req.body;
    
    try {
      if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "PLACEHOLDER_KEY") {
        const prompt = `You are WindSync AI Copilot, an expert Renewable Energy & IoT Assistant for Indian MSMEs.
Current IoT Telemetry Context:
Wind Speed: ${currentIoTLive.windSpeed} m/s, VAWT RPM: ${currentIoTLive.rpm}, Power: ${currentIoTLive.power} W, Voltage: ${currentIoTLive.voltage} V, Current: ${currentIoTLive.current} A, Battery SOC: ${currentIoTLive.batterySoc}%, Battery SOH: ${currentIoTLive.batterySoh}%, Battery Temp: ${currentIoTLive.batteryTemp}°C, Solar Output: ${currentIoTLive.solarOutput} W, Factory Load: ${currentIoTLive.factoryLoad} W.
Location: Chennai, Tamil Nadu. Commercial Electricity Tariff: ₹8.50/kWh.

User Question: "${question}"

Provide a direct, concise, highly authoritative answer with specific metrics, calculations in Indian Rupees (₹), and actionable engineering recommendations for the MSME factory manager.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: prompt,
        });

        if (response.text) {
          return res.json({ answer: response.text, source: "gemini-3.6-flash" });
        }
      }
    } catch (err) {
      console.error("Gemini API call error:", err);
    }

    // Domain-aware fallback answer generator
    let answer = "";
    const q = (question || "").toLowerCase();

    if (q.includes("low") || q.includes("generation")) {
      answer = `Today's wind power generation is currently at **${currentIoTLive.power} W** with ambient wind speed of **${currentIoTLive.windSpeed} m/s**. Wind speed is slightly below the rated 11.0 m/s for maximum 3kW output. However, your Solar Array is contributing **${currentIoTLive.solarOutput} W**, meeting **${Math.round(((currentIoTLive.power + currentIoTLive.solarOutput) / currentIoTLive.factoryLoad) * 100)}%** of factory load without pulling peak grid electricity (saving ₹685 today).`;
    } else if (q.includes("maintenance") || q.includes("bearing") || q.includes("service")) {
      answer = `Based on vibrational telemetry from ESP32 Hall sensors, bearing acoustic noise is optimal (0.02 mm/s RMS). Next scheduled preventive maintenance is due on **15th August 2026** for NLGI Grade 2 synthetic grease application on PMG generator rotor bearings.`;
    } else if (q.includes("battery") || q.includes("health") || q.includes("soh")) {
      answer = `Your 20kWh LiFePO4 battery pack is in **${currentIoTLive.batterySoh > 95 ? 'Excellent' : 'Good'}** health with **${currentIoTLive.batterySoh}% SOH** and current **${currentIoTLive.batterySoc}% SOC** at ${currentIoTLive.batteryTemp}°C. Estimated remaining lifespan is **9.6 years** over 3,518 additional cycles.`;
    } else {
      answer = `WindSync AI analysis of your Ambattur Unit-1 plant indicates steady hybrid energy harvesting. Current Wind VAWT Power is **${currentIoTLive.power} W** (${currentIoTLive.rpm} RPM), Solar is **${currentIoTLive.solarOutput} W**, and Battery SOC is **${currentIoTLive.batterySoc}%**. Projected monthly savings stand at **₹38,450**.`;
    }

    res.json({ answer, source: "windsync-analytics-engine" });
  });

  // 18. Predictive Maintenance API
  app.get("/api/predictive", (req, res) => {
    res.json({
      bearingHealthPct: 94.2,
      generatorEfficiencyPct: 92.4,
      batterySohPct: currentIoTLive.batterySoh,
      predictedMaintenanceDate: "2026-08-15",
      riskLevel: "Low",
      failureProbabilities: {
        bearingFailurePct: 2.1,
        generatorOverheatPct: 1.4,
        batteryCellImbalancePct: 3.8
      },
      recommendations: [
        "Schedule 6-month PMG rotor flange bolt torque verification.",
        "Check battery active balancing leads during scheduled monsoon audit.",
        "Clean solar panel dust layers to boost PV irradiance yield by ~4.5%."
      ]
    });
  });

  // Serve static files in production or Vite middleware in dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WindSync Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
