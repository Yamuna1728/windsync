import React, { useEffect, useState } from 'react';

import {
  Leaf,
  Droplets,
  Thermometer,
  FlaskConical,
  Wind,
  Zap,
  BatteryCharging,
  Waves,
  Activity,
  Power,
  Sprout,
  Map,
  CircleCheck
} from 'lucide-react';

interface HydroData {
  plants: number;
  waterLevel: number;
  waterTemp: number;
  ph: number;
  ec: number;
  dissolvedOxygen: number;
  solarPower: number;
  batterySoc: number;
}

interface EnergyFlow {
  renewablePower: number;
  msmeload: number;
  batteryPower: number;
  hydroponicPower: number;
}

export const GreenSpacePage: React.FC = () => {

  // =====================================================
  // HYDROPONIC DATA
  // =====================================================

  const [data, setData] = useState<HydroData>({
    plants: 48,
    waterLevel: 82,
    waterTemp: 24.5,
    ph: 6.2,
    ec: 1.8,
    dissolvedOxygen: 7.1,
    solarPower: 840,
    batterySoc: 82.4
  });


  // =====================================================
  // ENERGY DATA
  // =====================================================

  const [energyFlow, setEnergyFlow] = useState<EnergyFlow>({
    renewablePower: 1250,
    msmeload: 820,
    batteryPower: 300,
    hydroponicPower: 130
  });


  // =====================================================
  // CONTROLS
  // =====================================================

  const [pumpEnabled, setPumpEnabled] = useState(true);

  const [aerationEnabled, setAerationEnabled] = useState(true);

  const [selectedZone, setSelectedZone] =
    useState<number | null>(null);

  const [systemMessage, setSystemMessage] = useState(
    'GreenSpace operating normally'
  );

  const [energySource, setEnergySource] =
    useState<'RENEWABLE' | 'BATTERY'>('RENEWABLE');

  const [renewableAvailable, setRenewableAvailable] =
    useState(true);


  // =====================================================
  // SENSOR SIMULATION
  // =====================================================

  useEffect(() => {

    const interval = setInterval(() => {

      setData(prev => ({

        ...prev,

        waterTemp: Number(
          (
            prev.waterTemp +
            (Math.random() - 0.5) * 0.2
          ).toFixed(1)
        ),

        ph: Number(
          Math.max(
            5.5,
            Math.min(
              7,
              prev.ph +
              (Math.random() - 0.5) * 0.05
            )
          ).toFixed(2)
        ),

        dissolvedOxygen: Number(
          Math.max(
            5,
            Math.min(
              9,
              prev.dissolvedOxygen +
              (Math.random() - 0.5) * 0.2
            )
          ).toFixed(1)
        ),

        waterLevel: Math.max(
          0,
          Math.min(
            100,
            prev.waterLevel +
            (Math.random() > 0.7 ? -1 : 0)
          )
        )

      }));

    }, 3000);

    return () => clearInterval(interval);

  }, []);


  // =====================================================
  // ENERGY FLOW SIMULATION
  // =====================================================

  useEffect(() => {

    const interval = setInterval(() => {

      setEnergyFlow(prev => {

        const renewable = Math.max(
          0,
          prev.renewablePower +
          (Math.random() - 0.5) * 100
        );

        const hydroponicPower =
          pumpEnabled ? 130 : 50;

        const excess = Math.max(
          0,
          renewable - prev.msmeload
        );

        return {

          ...prev,

          renewablePower:
            Math.round(renewable),

          batteryPower:
            Math.round(excess),

          hydroponicPower

        };

      });

    }, 3000);

    return () => clearInterval(interval);

  }, [pumpEnabled]);


  // =====================================================
  // STATUS FUNCTIONS
  // =====================================================

  const getWaterStatus = () => {

    if (data.waterLevel < 20) {
      return 'CRITICAL';
    }

    if (data.waterLevel < 30) {
      return 'WARNING';
    }

    return 'NORMAL';
  };


  const getPHStatus = () => {

    if (data.ph < 5 || data.ph > 7) {
      return 'CRITICAL';
    }

    if (data.ph < 5.5 || data.ph > 6.5) {
      return 'WARNING';
    }

    return 'NORMAL';
  };


  const getECStatus = () => {

    if (data.ec < 0.8 || data.ec > 2.5) {
      return 'CRITICAL';
    }

    if (data.ec < 1.2 || data.ec > 2.0) {
      return 'WARNING';
    }

    return 'NORMAL';
  };


  const getOxygenStatus = () => {

    if (data.dissolvedOxygen < 4) {
      return 'CRITICAL';
    }

    if (data.dissolvedOxygen < 6) {
      return 'WARNING';
    }

    return 'NORMAL';
  };


  const getOverallHealth = () => {

    const statuses = [
      getWaterStatus(),
      getPHStatus(),
      getECStatus(),
      getOxygenStatus()
    ];

    if (statuses.includes('CRITICAL')) {
      return 'CRITICAL';
    }

    if (statuses.includes('WARNING')) {
      return 'WARNING';
    }

    return 'NORMAL';
  };


  const getStatusClass = (status: string) => {

    if (status === 'CRITICAL') {
      return 'bg-red-100 text-red-700';
    }

    if (status === 'WARNING') {
      return 'bg-amber-100 text-amber-700';
    }

    return 'bg-emerald-100 text-emerald-700';
  };

    // =====================================================
  // AUTOMATIC HYDROPONIC CONTROL
  // =====================================================

  useEffect(() => {

    if (data.waterLevel < 20) {

      setPumpEnabled(false);

      setSystemMessage(
        'Critical: Water level low. Pump stopped to protect the system.'
      );

      return;
    }


    if (data.dissolvedOxygen < 6) {

      setAerationEnabled(true);

      setSystemMessage(
        'Warning: Dissolved oxygen low. Aeration activated.'
      );

      return;
    }


    if (data.ph < 5.5 || data.ph > 6.5) {

      setSystemMessage(
        'Warning: pH outside optimal range. Nutrient adjustment required.'
      );

      return;
    }


    setPumpEnabled(true);

    setAerationEnabled(true);

    setSystemMessage(
      'GreenSpace operating normally'
    );

  }, [
    data.waterLevel,
    data.dissolvedOxygen,
    data.ph
  ]);


  // =====================================================
  // ENERGY PRIORITY
  // =====================================================

  useEffect(() => {

    const renewablePower =
      energyFlow.renewablePower;

    const totalRequired =
      energyFlow.msmeload +
      energyFlow.hydroponicPower;


    // Renewable energy gets first priority

    if (renewablePower >= totalRequired) {

      setEnergySource('RENEWABLE');

      setRenewableAvailable(true);

      return;
    }


    // Renewable energy insufficient.
    // Use LFP battery.

    if (data.batterySoc > 20) {

      setEnergySource('BATTERY');

      setRenewableAvailable(false);

      return;
    }


    // Battery also low

    setEnergySource('BATTERY');

    setRenewableAvailable(false);

  }, [
    energyFlow.renewablePower,
    energyFlow.msmeload,
    energyFlow.hydroponicPower,
    data.batterySoc
  ]);


  // =====================================================
  // METRIC CARD
  // =====================================================

  const MetricCard = ({
    icon: Icon,
    label,
    value,
    unit,
    iconClass
  }: {
    icon: React.ElementType;
    label: string;
    value: string | number;
    unit?: string;
    iconClass: string;
  }) => (

    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
            {label}
          </p>

          <p className="mt-2 text-2xl font-black text-slate-900">

            {value}

            {unit && (
              <span className="text-sm font-semibold text-slate-400 ml-1">
                {unit}
              </span>
            )}

          </p>

        </div>


        <div className={`p-3 rounded-xl ${iconClass}`}>

          <Icon className="w-5 h-5" />

        </div>

      </div>

    </div>
  );


  // =====================================================
  // PAGE START
  // =====================================================

  return (

    <div className="space-y-6 pb-12">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">

        <div className="flex items-center justify-between">

          <div className="flex items-center space-x-3">

            <div className="p-3 rounded-xl bg-emerald-100">

              <Leaf className="w-6 h-6 text-emerald-600" />

            </div>


            <div>

              <h1 className="text-xl font-bold text-slate-900">
                GreenSpace
              </h1>

              <p className="text-xs text-slate-500 mt-1">
                Rooftop Hydroponic Module • WindSync
              </p>

            </div>

          </div>


          {/* PUMP CONTROL */}

          <button
            onClick={() => setPumpEnabled(!pumpEnabled)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
              pumpEnabled
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >

            {pumpEnabled
              ? 'Pump ON'
              : 'Pump OFF'}

          </button>

        </div>

      </div>


      {/* =================================================
          MAIN METRICS
      ================================================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <MetricCard
          icon={Sprout}
          label="Active Plants"
          value={data.plants}
          iconClass="bg-emerald-100 text-emerald-600"
        />

        <MetricCard
          icon={Droplets}
          label="Water Level"
          value={data.waterLevel}
          unit="%"
          iconClass="bg-blue-100 text-blue-600"
        />

        <MetricCard
          icon={Thermometer}
          label="Water Temperature"
          value={data.waterTemp}
          unit="°C"
          iconClass="bg-orange-100 text-orange-600"
        />

        <MetricCard
          icon={FlaskConical}
          label="pH Level"
          value={data.ph}
          iconClass="bg-purple-100 text-purple-600"
        />

      </div>


      {/* =================================================
          SECOND METRICS
      ================================================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <MetricCard
          icon={Activity}
          label="EC / Nutrients"
          value={data.ec}
          unit="mS/cm"
          iconClass="bg-amber-100 text-amber-600"
        />

        <MetricCard
          icon={Wind}
          label="Dissolved Oxygen"
          value={data.dissolvedOxygen}
          unit="mg/L"
          iconClass="bg-cyan-100 text-cyan-600"
        />

        <MetricCard
          icon={Zap}
          label="Hydro Power Usage"
          value={energyFlow.hydroponicPower}
          unit="W"
          iconClass="bg-yellow-100 text-yellow-600"
        />

        <MetricCard
          icon={BatteryCharging}
          label="Battery SOC"
          value={data.batterySoc}
          unit="%"
          iconClass="bg-emerald-100 text-emerald-600"
        />

      </div>

         {/* =================================================
          ENERGY FLOW + SYSTEM STATUS
      ================================================= */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">


        {/* =================================================
            ENERGY FLOW
        ================================================= */}

        <div className="bg-slate-900 text-white rounded-2xl p-6">

          <div className="flex items-center space-x-2 mb-5">

            <Zap className="w-5 h-5 text-yellow-400" />

            <h2 className="font-bold">
              GreenSpace Energy Flow
            </h2>

          </div>


          <div className="space-y-4 text-sm">


            {/* RENEWABLE */}

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">

              <span>
                ☀️ Wind + Solar Generation
              </span>

              <strong>
                {energyFlow.renewablePower} W
              </strong>

            </div>


            <div className="flex justify-center text-slate-500">
              ↓
            </div>


            {/* MSME LOAD */}

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">

              <span>
                ⚡ MSME Load
              </span>

              <strong>
                {energyFlow.msmeload} W
              </strong>

            </div>


            <div className="flex justify-center text-slate-500">
              ↓
            </div>


            {/* BATTERY */}

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">

              <span>
                🔋 Excess → LFP Battery
              </span>

              <strong>
                {energyFlow.batteryPower} W
              </strong>

            </div>


            <div className="flex justify-center text-slate-500">
              ↓
            </div>


            {/* HYDROPONICS */}

            <div className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-xl">

              <span>
                💧 GreenSpace
              </span>

              <strong>
                {energyFlow.hydroponicPower} W
              </strong>

            </div>

          </div>

        </div>


        {/* =================================================
            SYSTEM STATUS
        ================================================= */}

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

          <div className="flex items-center space-x-2 mb-5">

            <Activity className="w-5 h-5 text-emerald-500" />

            <h2 className="font-bold text-slate-900">
              System Status
            </h2>

          </div>


          <div className="space-y-3">


            {/* AUTOMATION */}

            <div className="bg-slate-900 text-white rounded-2xl p-5">

              <div className="flex items-center gap-2 mb-2">

                <Activity className="w-5 h-5 text-emerald-400" />

                <h3 className="font-bold">
                  GreenSpace Automation
                </h3>

              </div>


              <p className="text-xs text-slate-300">
                {systemMessage}
              </p>


              <div className="grid grid-cols-2 gap-3 mt-4">

                <div className="bg-white/5 rounded-xl p-3">

                  <p className="text-[10px] text-slate-400 uppercase">
                    Water Pump
                  </p>

                  <p
                    className={`text-sm font-bold mt-1 ${
                      pumpEnabled
                        ? 'text-emerald-400'
                        : 'text-red-400'
                    }`}
                  >
                    {pumpEnabled
                      ? 'AUTOMATIC ON'
                      : 'AUTOMATIC OFF'}
                  </p>

                </div>


                <div className="bg-white/5 rounded-xl p-3">

                  <p className="text-[10px] text-slate-400 uppercase">
                    Aeration
                  </p>

                  <p className="text-sm font-bold text-emerald-400 mt-1">
                    {aerationEnabled
                      ? 'ACTIVE'
                      : 'OFF'}
                  </p>

                </div>

              </div>

            </div>


            {/* WATER */}

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">

              <span className="text-sm text-slate-600">
                Water Level
              </span>

              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusClass(
                  getWaterStatus()
                )}`}
              >
                {getWaterStatus()}
              </span>

            </div>


            {/* PUMP */}

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">

              <span className="text-sm text-slate-600">
                Pump
              </span>

              <button
                onClick={() => setPumpEnabled(!pumpEnabled)}
                className={`flex items-center gap-2 text-xs font-bold ${
                  pumpEnabled
                    ? 'text-emerald-600'
                    : 'text-slate-400'
                }`}
              >

                <Power className="w-4 h-4" />

                {pumpEnabled
                  ? 'ON'
                  : 'OFF'}

              </button>

            </div>


            {/* NUTRIENTS */}

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">

              <span className="text-sm text-slate-600">
                Nutrient Level
              </span>

              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusClass(
                  getECStatus()
                )}`}
              >
                {getECStatus()}
              </span>

            </div>


            {/* OVERALL HEALTH */}

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">

              <span className="text-sm text-slate-600">
                Overall Health
              </span>

              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusClass(
                  getOverallHealth()
                )}`}
              >
                {getOverallHealth()}
              </span>

            </div>


            {/* PH + OXYGEN */}

            <div className="grid grid-cols-2 gap-3 mt-3">

              <div className="p-4 bg-slate-50 rounded-xl">

                <p className="text-xs text-slate-500">
                  pH Status
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-lg text-xs font-bold ${getStatusClass(
                    getPHStatus()
                  )}`}
                >
                  {getPHStatus()}
                </span>

              </div>


              <div className="p-4 bg-slate-50 rounded-xl">

                <p className="text-xs text-slate-500">
                  Oxygen Status
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-lg text-xs font-bold ${getStatusClass(
                    getOxygenStatus()
                  )}`}
                >
                  {getOxygenStatus()}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

               {/* =================================================
          HYDROPONIC ENERGY CONSUMPTION
      ================================================= */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <div className="flex items-center space-x-2 mb-5">

          <Zap className="w-5 h-5 text-yellow-500" />

          <h2 className="font-bold text-slate-900">
            Hydroponic Energy Consumption
          </h2>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">


          {/* WATER PUMP */}

          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">

            <span className="text-sm text-slate-600">
              💧 Water Pump
            </span>

            <strong className="text-sm">
              {pumpEnabled ? '80 W' : '0 W'}
            </strong>

          </div>


          {/* AERATION */}

          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">

            <span className="text-sm text-slate-600">
              💨 Aeration
            </span>

            <strong className="text-sm">
              {aerationEnabled ? '40 W' : '0 W'}
            </strong>

          </div>


          {/* SENSORS */}

          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">

            <span className="text-sm text-slate-600">
              📡 Sensors + ESP32
            </span>

            <strong className="text-sm">
              10 W
            </strong>

          </div>

        </div>


        {/* TOTAL */}

        <div className="flex justify-between items-center p-4 mt-3 bg-emerald-50 rounded-xl">

          <span className="text-sm font-bold text-emerald-900">
            Total Hydroponic Consumption
          </span>

          <strong className="text-sm text-emerald-600">
            {energyFlow.hydroponicPower} W
          </strong>

        </div>

      </div>


      {/* =================================================
          ENERGY SOURCE PRIORITY
      ================================================= */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <div className="flex items-center gap-2 mb-5">

          <BatteryCharging className="w-5 h-5 text-emerald-600" />

          <div>

            <h2 className="font-bold text-slate-900">
              GreenSpace Energy Priority
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Smart selection of renewable and stored energy
            </p>

          </div>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


          {/* RENEWABLE */}

          <div
            className={`p-5 rounded-2xl border ${
              energySource === 'RENEWABLE'
                ? 'border-emerald-300 bg-emerald-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >

            <div className="flex items-center justify-between">

              <span className="text-sm font-bold text-slate-700">
                🌬️☀️ Renewable
              </span>

              {energySource === 'RENEWABLE' && (
                <span className="text-[10px] font-bold text-emerald-600">
                  ACTIVE
                </span>
              )}

            </div>

            <p className="text-2xl font-black text-slate-900 mt-3">
              {energyFlow.renewablePower} W
            </p>

            <p className="text-[10px] text-slate-500 mt-1">
              Wind + Solar available
            </p>

          </div>


          {/* LFP BATTERY */}

          <div
            className={`p-5 rounded-2xl border ${
              energySource === 'BATTERY'
                ? 'border-blue-300 bg-blue-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >

            <div className="flex items-center justify-between">

              <span className="text-sm font-bold text-slate-700">
                🔋 LFP Battery
              </span>

              {energySource === 'BATTERY' && (
                <span className="text-[10px] font-bold text-blue-600">
                  ACTIVE
                </span>
              )}

            </div>

            <p className="text-2xl font-black text-slate-900 mt-3">
              {data.batterySoc}%
            </p>

            <p className="text-[10px] text-slate-500 mt-1">
              Stored energy
            </p>

          </div>


          {/* CURRENT SOURCE */}

          <div className="p-5 rounded-2xl bg-slate-900 text-white">

            <p className="text-[10px] uppercase tracking-wide text-slate-400 font-bold">
              Current Source
            </p>

            <p className="text-xl font-black mt-3">

              {energySource === 'RENEWABLE'
                ? 'RENEWABLE'
                : 'LFP BATTERY'}

            </p>

            <p className="text-[10px] text-slate-400 mt-1">
              GreenSpace demand: {energyFlow.hydroponicPower} W
            </p>

          </div>

        </div>


        <div className="mt-4 p-4 bg-slate-50 rounded-xl">

          <p className="text-xs text-slate-600">

            <strong>Smart Priority:</strong>{' '}

            {renewableAvailable
              ? 'Available renewable energy is prioritized for GreenSpace operation.'
              : 'Renewable energy is insufficient, so GreenSpace is supported by the LFP battery.'}

          </p>

        </div>

      </div>


      {/* =================================================
          ROOFTOP GREENSPACE LAYOUT
      ================================================= */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <div className="flex items-center gap-2 mb-6">

          <Map className="w-5 h-5 text-emerald-600" />

          <div>

            <h2 className="font-bold text-slate-900">
              Rooftop GreenSpace Layout
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Hydroponic zones between vertical wind turbines
            </p>

          </div>

        </div>


        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6">

          <div className="absolute top-3 right-4 text-[10px] font-bold text-slate-400 uppercase">
            WindSync Rooftop
          </div>


          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center mt-6">


            {/* VAWT 1 */}

            <div className="flex flex-col items-center">

              <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center shadow-lg">

                <Wind className="w-10 h-10 text-white" />

              </div>

              <p className="mt-3 text-xs font-bold text-slate-700">
                VAWT-01
              </p>

              <span className="text-[10px] text-emerald-600 font-bold">
                GENERATING
              </span>

            </div>


            {/* GREENSPACE 1 */}

            <button
              onClick={() => setSelectedZone(1)}
              className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-2xl p-4 text-center hover:bg-emerald-100 transition cursor-pointer"
            >

              <Sprout className="w-7 h-7 mx-auto text-emerald-600" />

              <p className="mt-2 text-xs font-bold text-emerald-800">
                GreenSpace-01
              </p>

              <p className="text-[10px] text-emerald-600 mt-1">
                12 Plants
              </p>

              <div className="flex justify-center items-center gap-1 mt-2">

                <CircleCheck className="w-3 h-3 text-emerald-600" />

                <span className="text-[9px] font-bold text-emerald-600">
                  ACTIVE
                </span>

              </div>

            </button>


            {/* VAWT 2 */}

            <div className="flex flex-col items-center">

              <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center shadow-lg">

                <Wind className="w-10 h-10 text-white" />

              </div>

              <p className="mt-3 text-xs font-bold text-slate-700">
                VAWT-02
              </p>

              <span className="text-[10px] text-emerald-600 font-bold">
                GENERATING
              </span>

            </div>


            {/* GREENSPACE 2 */}

            <button
              onClick={() => setSelectedZone(2)}
              className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-2xl p-4 text-center hover:bg-emerald-100 transition cursor-pointer"
            >

              <Sprout className="w-7 h-7 mx-auto text-emerald-600" />

              <p className="mt-2 text-xs font-bold text-emerald-800">
                GreenSpace-02
              </p>

              <p className="text-[10px] text-emerald-600 mt-1">
                12 Plants
              </p>

              <div className="flex justify-center items-center gap-1 mt-2">

                <CircleCheck className="w-3 h-3 text-emerald-600" />

                <span className="text-[9px] font-bold text-emerald-600">
                  ACTIVE
                </span>

              </div>

            </button>


            {/* VAWT 3 */}

            <div className="flex flex-col items-center">

              <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center shadow-lg">

                <Wind className="w-10 h-10 text-white" />

              </div>

              <p className="mt-3 text-xs font-bold text-slate-700">
                VAWT-03
              </p>

              <span className="text-[10px] text-emerald-600 font-bold">
                GENERATING
              </span>

            </div>

          </div>


          {/* FLOW DESCRIPTION */}

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            <span className="px-3 py-2 rounded-lg bg-slate-900 text-white text-[10px] font-bold">
              🌬️ VAWT
            </span>

            <span className="text-slate-400 flex items-center">
              →
            </span>

            <span className="px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 text-[10px] font-bold">
              🌱 GreenSpace
            </span>

            <span className="text-slate-400 flex items-center">
              →
            </span>

            <span className="px-3 py-2 rounded-lg bg-blue-100 text-blue-700 text-[10px] font-bold">
              💧 Hydroponics
            </span>

          </div>

        </div>

      </div>

           {/* =================================================
          SELECTED GREENSPACE ZONE
      ================================================= */}

      {selectedZone !== null && (

        <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm">


          <div className="flex items-center justify-between mb-5">

            <div className="flex items-center gap-3">

              <div className="p-3 rounded-xl bg-emerald-100">

                <Sprout className="w-6 h-6 text-emerald-600" />

              </div>


              <div>

                <h2 className="font-bold text-slate-900">

                  GreenSpace-
                  {selectedZone
                    .toString()
                    .padStart(2, '0')}

                </h2>

                <p className="text-xs text-slate-500">
                  Hydroponic Growing Zone
                </p>

              </div>

            </div>


            <button
              onClick={() => setSelectedZone(null)}
              className="text-xs font-bold text-slate-400 hover:text-slate-700"
            >
              CLOSE
            </button>

          </div>


          {/* ZONE METRICS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            <MetricCard
              icon={Sprout}
              label="Plants"
              value={12}
              iconClass="bg-emerald-100 text-emerald-600"
            />

            <MetricCard
              icon={Droplets}
              label="Water Level"
              value={data.waterLevel}
              unit="%"
              iconClass="bg-blue-100 text-blue-600"
            />

            <MetricCard
              icon={FlaskConical}
              label="pH"
              value={data.ph}
              iconClass="bg-purple-100 text-purple-600"
            />

            <MetricCard
              icon={Activity}
              label="EC"
              value={data.ec}
              unit="mS/cm"
              iconClass="bg-amber-100 text-amber-600"
            />

          </div>


          {/* ZONE DETAILS */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">


            <div className="p-4 bg-slate-50 rounded-xl">

              <div className="flex justify-between">

                <span className="text-sm text-slate-600">
                  Dissolved Oxygen
                </span>

                <strong className="text-sm text-cyan-600">
                  {data.dissolvedOxygen} mg/L
                </strong>

              </div>

            </div>


            <div className="p-4 bg-slate-50 rounded-xl">

              <div className="flex justify-between">

                <span className="text-sm text-slate-600">
                  Pump Status
                </span>

                <strong
                  className={`text-sm ${
                    pumpEnabled
                      ? 'text-emerald-600'
                      : 'text-slate-400'
                  }`}
                >
                  {pumpEnabled
                    ? 'RUNNING'
                    : 'OFF'}
                </strong>

              </div>

            </div>


            <div className="p-4 bg-slate-50 rounded-xl">

              <div className="flex justify-between">

                <span className="text-sm text-slate-600">
                  pH Status
                </span>

                <strong
                  className={`text-xs font-bold px-3 py-1 rounded-lg ${getStatusClass(
                    getPHStatus()
                  )}`}
                >
                  {getPHStatus()}
                </strong>

              </div>

            </div>


            <div className="p-4 bg-slate-50 rounded-xl">

              <div className="flex justify-between">

                <span className="text-sm text-slate-600">
                  Overall Health
                </span>

                <strong
                  className={`text-xs font-bold px-3 py-1 rounded-lg ${getStatusClass(
                    getOverallHealth()
                  )}`}
                >
                  {getOverallHealth()}
                </strong>

              </div>

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          GREENSPACE CONCEPT
      ================================================= */}

      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">

        <div className="flex items-start space-x-3">

          <Waves className="w-5 h-5 text-emerald-600 mt-0.5" />


          <div>

            <h3 className="font-bold text-emerald-900">
              GreenSpace Concept
            </h3>


            <p className="text-xs text-emerald-800 mt-2 leading-relaxed">

              GreenSpace utilizes the unused spaces between
              WindSync rooftop turbines for hydroponic cultivation.
              Renewable energy from the WindSync system powers
              water circulation and aeration, while excess energy
              can be stored in the LFP battery for continued operation.

            </p>

          </div>

        </div>

      </div>


    </div>

  );

}; 