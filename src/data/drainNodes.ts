import type { DrainNode, PredictionResult, RiskLevel, ScenarioPreset } from '../types';

/**
 * Deterministic AI/ML Blockage & Flood Risk Prediction Engine.
 * Evaluates multi-sensor fusion (Ultrasonic Depth + Hall Flow + Rainfall Intensity)
 * to separate normal heavy storm runoff from hidden drain blockages.
 */
export function predictFloodRisk(
  ultrasonicDistCm: number,
  manholeDepthCm: number,
  flowRateLpm: number,
  rainfallMmHr: number
): PredictionResult {
  const clampedDist = Math.max(5, Math.min(manholeDepthCm, ultrasonicDistCm));
  const waterDepthCm = Math.max(0, manholeDepthCm - clampedDist);
  const fillRatioPct = Math.round((waterDepthCm / manholeDepthCm) * 100);

  // Expected healthy flow increases with water depth and rainfall intensity
  const expectedFlowLpm = Number(
    Math.max(2.5, Math.min(30, 3.0 + rainfallMmHr * 0.28 + (fillRatioPct / 100) * 10)).toFixed(1)
  );

  // Flow deficit measures how much slower water is moving compared to healthy pipe capacity
  const rawDeficit =
    expectedFlowLpm > 0 ? Math.max(0, (expectedFlowLpm - flowRateLpm) / expectedFlowLpm) : 0;
  const flowDeficitPct = Math.round(rawDeficit * 100);

  // Blockage probability fuses fill ratio + flow deficit + dry-weather accumulation anomaly
  const dryAnomalyBoost = rainfallMmHr < 5 && fillRatioPct > 45 ? 18 : 0;
  const highDepthLowFlowBoost = fillRatioPct > 65 && flowRateLpm < 8 ? 22 : 0;

  const rawBlockage =
    flowDeficitPct * 0.62 + fillRatioPct * 0.28 + dryAnomalyBoost + highDepthLowFlowBoost;
  const blockageProbabilityPct = Math.max(4, Math.min(99, Math.round(rawBlockage)));

  // Estimate net rise rate (cm/min) based on rain inflow minus actual drain outflow
  const inflowRateCmMin = 0.4 + rainfallMmHr * 0.085;
  const outflowRateCmMin = flowRateLpm * 0.16;
  const netRiseCmMin = inflowRateCmMin - outflowRateCmMin;

  const remainingHeadroomCm = Math.max(0, manholeDepthCm - waterDepthCm);
  let timeToOverflowMin: number | null = null;
  if (remainingHeadroomCm <= 8) {
    timeToOverflowMin = 2;
  } else if (netRiseCmMin > 0.35) {
    timeToOverflowMin = Math.max(3, Math.min(180, Math.round(remainingHeadroomCm / netRiseCmMin)));
  }

  let riskLevel: RiskLevel = 'LOW';
  let diagnosis = 'Normal Drain Flow';
  let reasoning =
    'Water depth and pipe flow velocity match current rainfall conditions with no signs of obstruction.';
  let recommendedAction = 'Continue routine 30-second telemetry monitoring.';

  if (
    (fillRatioPct >= 75 && flowDeficitPct >= 50) ||
    blockageProbabilityPct >= 78 ||
    (timeToOverflowMin !== null && timeToOverflowMin <= 25)
  ) {
    riskLevel = 'HIGH';
    diagnosis = 'Critical Blockage & Overflow Imminent';
    reasoning = `Drain is ${fillRatioPct}% full while flow (${flowRateLpm.toFixed(1)} L/min) is ${flowDeficitPct}% below expected baseline (${expectedFlowLpm} L/min). Silt or plastic debris is restricting discharge.`;
    recommendedAction =
      'Dispatch municipal jetting crew immediately and trigger roadside waterlogging alerts.';
  } else if (
    fillRatioPct >= 50 ||
    blockageProbabilityPct >= 48 ||
    (flowDeficitPct >= 40 && rainfallMmHr >= 10)
  ) {
    riskLevel = 'MODERATE';
    diagnosis = 'Partial Blockage Forming';
    reasoning = `Water level (${fillRatioPct}% capacity) is rising faster than pipe outflow (${flowRateLpm.toFixed(1)} L/min vs. ${expectedFlowLpm} L/min expected). Early obstruction likely.`;
    recommendedAction =
      'Schedule preventive manhole inspection and debris clearance before peak rain.';
  } else if (rainfallMmHr >= 35 && flowRateLpm >= 16) {
    riskLevel = 'LOW';
    diagnosis = 'Heavy Rain · Healthy Discharge';
    reasoning = `High rainfall (${rainfallMmHr} mm/hr) is actively draining at ${flowRateLpm.toFixed(1)} L/min. No blockage signature detected.`;
    recommendedAction = 'Monitor storm surge capacity; no physical intervention required.';
  }

  return {
    waterDepthCm,
    fillRatioPct,
    expectedFlowLpm,
    flowDeficitPct,
    blockageProbabilityPct,
    timeToOverflowMin,
    riskLevel,
    diagnosis,
    reasoning,
    recommendedAction,
  };
}

export function getInitialNodes(preset: ScenarioPreset = 'localized-clog'): DrainNode[] {
  const base: Omit<
    DrainNode,
    'ultrasonicDistCm' | 'flowRateLpm' | 'rainfallMmHr' | 'crewDispatched'
  >[] = [
    {
      id: 'ND-01',
      name: 'Hindmata Junction',
      ward: 'Ward F/South',
      trunk: 'Central Trunk',
      manholeDepthCm: 220,
      batteryPct: 94,
      wifiRssiDbm: -61,
      lastUpdated: 'Just now',
      mapX: 255,
      mapY: 228,
    },
    {
      id: 'ND-02',
      name: 'Sion Circle',
      ward: 'Ward F/North',
      trunk: 'Mithi Outfall',
      manholeDepthCm: 240,
      batteryPct: 89,
      wifiRssiDbm: -66,
      lastUpdated: 'Just now',
      mapX: 365,
      mapY: 185,
    },
    {
      id: 'ND-03',
      name: 'Milan Subway',
      ward: 'Ward H/West',
      trunk: 'Western Trunk',
      manholeDepthCm: 200,
      batteryPct: 91,
      wifiRssiDbm: -58,
      lastUpdated: 'Just now',
      mapX: 135,
      mapY: 152,
    },
    {
      id: 'ND-04',
      name: 'Andheri Subway',
      ward: 'Ward K/West',
      trunk: 'Western Trunk',
      manholeDepthCm: 210,
      batteryPct: 87,
      wifiRssiDbm: -64,
      lastUpdated: 'Just now',
      mapX: 120,
      mapY: 74,
    },
    {
      id: 'ND-05',
      name: 'Dadar TT Circle',
      ward: 'Ward G/North',
      trunk: 'Central Trunk',
      manholeDepthCm: 230,
      batteryPct: 96,
      wifiRssiDbm: -55,
      lastUpdated: 'Just now',
      mapX: 225,
      mapY: 182,
    },
    {
      id: 'ND-06',
      name: 'Kurla LBS Marg',
      ward: 'Ward L',
      trunk: 'Mithi Outfall',
      manholeDepthCm: 250,
      batteryPct: 84,
      wifiRssiDbm: -69,
      lastUpdated: 'Just now',
      mapX: 430,
      mapY: 124,
    },
    {
      id: 'ND-07',
      name: "King's Circle",
      ward: 'Ward F/North',
      trunk: 'Central Trunk',
      manholeDepthCm: 220,
      batteryPct: 92,
      wifiRssiDbm: -60,
      lastUpdated: 'Just now',
      mapX: 300,
      mapY: 205,
    },
    {
      id: 'ND-08',
      name: 'IIT Powai Gate',
      ward: 'Ward S',
      trunk: 'Mithi Headwater',
      manholeDepthCm: 200,
      batteryPct: 98,
      wifiRssiDbm: -52,
      lastUpdated: 'Just now',
      mapX: 545,
      mapY: 66,
    },
  ];

  const readingsByPreset: Record<
    ScenarioPreset,
    Record<string, { dist: number; flow: number; rain: number }>
  > = {
    'dry-baseline': {
      'ND-01': { dist: 192, flow: 4.5, rain: 0 },
      'ND-02': { dist: 210, flow: 5.0, rain: 0 },
      'ND-03': { dist: 175, flow: 3.8, rain: 0 },
      'ND-04': { dist: 180, flow: 4.1, rain: 0 },
      'ND-05': { dist: 202, flow: 4.9, rain: 0 },
      'ND-06': { dist: 218, flow: 5.2, rain: 0 },
      'ND-07': { dist: 190, flow: 4.4, rain: 0 },
      'ND-08': { dist: 178, flow: 4.0, rain: 0 },
    },
    'normal-monsoon': {
      'ND-01': { dist: 132, flow: 19.8, rain: 34 },
      'ND-02': { dist: 150, flow: 21.4, rain: 32 },
      'ND-03': { dist: 118, flow: 18.6, rain: 36 },
      'ND-04': { dist: 126, flow: 19.2, rain: 35 },
      'ND-05': { dist: 145, flow: 20.5, rain: 31 },
      'ND-06': { dist: 158, flow: 22.0, rain: 30 },
      'ND-07': { dist: 138, flow: 18.9, rain: 33 },
      'ND-08': { dist: 140, flow: 19.5, rain: 28 },
    },
    'localized-clog': {
      'ND-01': { dist: 38, flow: 3.4, rain: 38 }, // Hindmata High Risk Clog
      'ND-02': { dist: 144, flow: 21.2, rain: 35 },
      'ND-03': { dist: 76, flow: 8.2, rain: 34 }, // Milan Subway Moderate Clog
      'ND-04': { dist: 128, flow: 19.6, rain: 32 },
      'ND-05': { dist: 148, flow: 20.8, rain: 34 },
      'ND-06': { dist: 46, flow: 4.1, rain: 41 }, // Kurla High Risk Clog
      'ND-07': { dist: 102, flow: 12.1, rain: 35 }, // King's Circle Moderate
      'ND-08': { dist: 142, flow: 19.4, rain: 29 },
    },
    'critical-storm': {
      'ND-01': { dist: 24, flow: 2.2, rain: 74 },
      'ND-02': { dist: 48, flow: 5.4, rain: 68 },
      'ND-03': { dist: 28, flow: 2.8, rain: 71 },
      'ND-04': { dist: 34, flow: 3.6, rain: 69 },
      'ND-05': { dist: 88, flow: 14.5, rain: 66 },
      'ND-06': { dist: 32, flow: 3.1, rain: 76 },
      'ND-07': { dist: 56, flow: 7.5, rain: 68 },
      'ND-08': { dist: 112, flow: 24.5, rain: 64 }, // Healthy high-flow node despite heavy rain!
    },
  };

  const map = readingsByPreset[preset];
  return base.map((node) => ({
    ...node,
    ultrasonicDistCm: map[node.id].dist,
    flowRateLpm: map[node.id].flow,
    rainfallMmHr: map[node.id].rain,
    crewDispatched: false,
  }));
}
