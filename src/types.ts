export interface SubmissionMeta {
  teamOrStudent: string;
  rollOrGroup: string;
  department: string;
  institution: string;
  guideName: string;
  submissionDate: string;
}

export type AppTab = 'monitor' | 'simulator' | 'architecture' | 'concept-note';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export type ScenarioPreset =
  | 'normal-monsoon'
  | 'localized-clog'
  | 'critical-storm'
  | 'dry-baseline';

export interface DrainNode {
  id: string;
  name: string;
  ward: string;
  trunk: string;
  manholeDepthCm: number;
  ultrasonicDistCm: number;
  flowRateLpm: number;
  rainfallMmHr: number;
  batteryPct: number;
  wifiRssiDbm: number;
  lastUpdated: string;
  crewDispatched: boolean;
  /** Coordinates in the 680x320 SVG Mumbai drainage network map */
  mapX: number;
  mapY: number;
}

export interface PredictionResult {
  waterDepthCm: number;
  fillRatioPct: number;
  expectedFlowLpm: number;
  flowDeficitPct: number;
  blockageProbabilityPct: number;
  timeToOverflowMin: number | null;
  riskLevel: RiskLevel;
  diagnosis: string;
  reasoning: string;
  recommendedAction: string;
}

export interface DispatchLogEntry {
  id: string;
  nodeId: string;
  location: string;
  timestamp: string;
  riskLevel: RiskLevel;
  blockagePct: number;
  status: 'Crew Dispatched' | 'Drain Cleared';
  note: string;
}
