import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Pause,
  Play,
  Search,
  Send,
  ShieldAlert,
  Waves,
} from 'lucide-react';
import { predictFloodRisk } from '../../data/drainNodes';
import type {
  DispatchLogEntry,
  DrainNode,
  RiskLevel,
  ScenarioPreset,
} from '../../types';

interface LiveMonitorViewProps {
  nodes: DrainNode[];
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  scenario: ScenarioPreset;
  onChangeScenario: (preset: ScenarioPreset) => void;
  isLiveStreaming: boolean;
  onToggleLiveStream: () => void;
  onDispatchCrew: (nodeId: string) => void;
  onClearDrain: (nodeId: string) => void;
  dispatchLog: DispatchLogEntry[];
}

const SCENARIOS: { id: ScenarioPreset; label: string }[] = [
  { id: 'localized-clog', label: 'Localized Clogs' },
  { id: 'normal-monsoon', label: 'Normal Monsoon' },
  { id: 'critical-storm', label: 'Critical Storm' },
  { id: 'dry-baseline', label: 'Dry Weather' },
];

export function LiveMonitorView({
  nodes,
  selectedNodeId,
  onSelectNode,
  scenario,
  onChangeScenario,
  isLiveStreaming,
  onToggleLiveStream,
  onDispatchCrew,
  onClearDrain,
  dispatchLog,
}: LiveMonitorViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'ALL' | RiskLevel>('ALL');

  const enrichedNodes = useMemo(() => {
    return nodes.map((node) => ({
      node,
      prediction: predictFloodRisk(
        node.ultrasonicDistCm,
        node.manholeDepthCm,
        node.flowRateLpm,
        node.rainfallMmHr
      ),
    }));
  }, [nodes]);

  const selectedEntry =
    enrichedNodes.find((item) => item.node.id === selectedNodeId) ||
    enrichedNodes[0];

  const kpis = useMemo(() => {
    const highCount = enrichedNodes.filter(
      (n) => n.prediction.riskLevel === 'HIGH'
    ).length;
    const modCount = enrichedNodes.filter(
      (n) => n.prediction.riskLevel === 'MODERATE'
    ).length;
    const avgFlow =
      enrichedNodes.reduce((sum, n) => sum + n.node.flowRateLpm, 0) /
      Math.max(1, enrichedNodes.length);
    const peakRain = Math.max(
      ...enrichedNodes.map((n) => n.node.rainfallMmHr)
    );
    return {
      total: enrichedNodes.length,
      highCount,
      modCount,
      avgFlow: avgFlow.toFixed(1),
      peakRain: peakRain.toFixed(0),
    };
  }, [enrichedNodes]);

  const filteredNodes = useMemo(() => {
    return enrichedNodes.filter(({ node, prediction }) => {
      const matchesRisk =
        riskFilter === 'ALL' || prediction.riskLevel === riskFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        node.id.toLowerCase().includes(q) ||
        node.name.toLowerCase().includes(q) ||
        node.ward.toLowerCase().includes(q);
      return matchesRisk && matchesQuery;
    });
  }, [enrichedNodes, riskFilter, searchQuery]);

  const riskBadgeStyle = (risk: RiskLevel) => {
    if (risk === 'HIGH') {
      return 'bg-red-50 text-red-800 border-red-200';
    }
    if (risk === 'MODERATE') {
      return 'bg-amber-50 text-amber-800 border-amber-200';
    }
    return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  };

  const riskNodeColor = (risk: RiskLevel) => {
    if (risk === 'HIGH') return { fill: '#DC2626', stroke: '#991B1B', label: 'HIGH' };
    if (risk === 'MODERATE') return { fill: '#D97706', stroke: '#92400E', label: 'MOD' };
    return { fill: '#16A34A', stroke: '#166534', label: 'LOW' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-5">
      {/* Page Title & Scenario Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate-500 mb-1">
            <span className="font-semibold text-[#1E3A8A]">Mumbai Stormwater Network</span>
            <span aria-hidden="true">·</span>
            <span>AI-Based Prediction of Urban Flooding Due to Blocked Drains</span>
          </div>
          <h1 className="text-[24px] md:text-[28px] font-bold tracking-tight text-slate-900">
            DrainGuard City Flood Monitoring
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Scenario Preset Selector */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-blue-200 rounded-md"
            role="group"
            aria-label="Monsoon simulation scenario"
          >
            {SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeScenario(item.id)}
                className={`px-2.5 py-1.5 text-[12px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  scenario === item.id
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-600 hover:text-[#1E3A8A] hover:bg-blue-50/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleLiveStream}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isLiveStreaming
                ? 'bg-[#EFF6FF] border-blue-300 text-[#1E3A8A]'
                : 'bg-white border-slate-300 text-slate-700 hover:border-blue-300'
            }`}
          >
            {isLiveStreaming ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause Sensor Feed</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume Sensor Feed</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[12px] font-medium text-slate-500">
            Monitored Drain Nodes
          </div>
          <div className="mt-1 text-[26px] font-bold font-mono tabular-nums text-[#1E3A8A]">
            {kpis.total}
          </div>
          <div className="mt-0.5 text-[11.5px] text-slate-600">
            ESP32 Wi-Fi telemetry active
          </div>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[12px] font-medium text-slate-500">
            Active Flood Alerts
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span
              className={`text-[26px] font-bold font-mono tabular-nums ${
                kpis.highCount > 0 ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {kpis.highCount}
            </span>
            <span className="text-[12px] font-semibold text-slate-600">
              High · {kpis.modCount} Moderate
            </span>
          </div>
          <div className="mt-0.5 text-[11.5px] text-slate-600">
            AI blockage detection enabled
          </div>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[12px] font-medium text-slate-500">
            Avg. Pipe Flow Rate
          </div>
          <div className="mt-1 text-[26px] font-bold font-mono tabular-nums text-slate-900">
            {kpis.avgFlow}{' '}
            <span className="text-[13px] font-normal text-slate-500">L/min</span>
          </div>
          <div className="mt-0.5 text-[11.5px] text-slate-600">
            YF-S201 Hall-effect network mean
          </div>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[12px] font-medium text-slate-500">
            Peak Local Rainfall
          </div>
          <div className="mt-1 text-[26px] font-bold font-mono tabular-nums text-[#1E3A8A]">
            {kpis.peakRain}{' '}
            <span className="text-[13px] font-normal text-slate-500">mm/hr</span>
          </div>
          <div className="mt-0.5 text-[11.5px] text-slate-600">
            Tipping-bucket rain gauge input
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Mumbai Topology Map + Selected Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Mumbai Ward Stormwater Network Map */}
        <div className="lg:col-span-7 bg-white border border-blue-200/80 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-3">
              <div>
                <h2 className="text-[15px] font-bold text-[#1E3A8A]">
                  Mumbai Stormwater Trunk &amp; Hotspot Map
                </h2>
                <p className="text-[12px] text-slate-500">
                  Click any node to inspect live Ultrasonic, Flow, and AI prediction telemetry
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
                  Low
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-600 inline-block" />
                  Moderate
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-red-600 inline-block" />
                  High Risk
                </span>
              </div>
            </div>

            <div className="border border-blue-100 rounded-md bg-[#F8FBFF] p-2">
              <svg
                viewBox="0 0 640 280"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive schematic map of 8 Mumbai stormwater drain nodes"
              >
                {/* Blueprint grid lines */}
                <defs>
                  <pattern
                    id="mumbai-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#E2ECFA"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="640" height="280" fill="url(#mumbai-grid)" />

                {/* Coastline / Mahim Creek / Mithi Basin schematic */}
                <path
                  d="M 0 185 Q 70 190 95 235 L 125 280 L 0 280 Z"
                  fill="#DBEAFE"
                  opacity="0.55"
                />
                <path
                  d="M 555 24 Q 515 70 465 112 T 370 175 T 235 215"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity="0.45"
                />
                <text
                  x="485"
                  y="112"
                  fontSize="9"
                  fontWeight="600"
                  fill="#2563EB"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  MITHI BASIN
                </text>

                {/* Primary Drainage Trunk Connections */}
                {/* Western Trunk: Andheri -> Milan -> Dadar */}
                <polyline
                  points="120,74 135,152 225,182"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                {/* Central Trunk: Dadar -> Hindmata -> King's Circle -> Sion */}
                <polyline
                  points="225,182 255,228 300,205 365,185"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2"
                />
                {/* Mithi Trunk: IIT Powai -> Kurla -> Sion */}
                <polyline
                  points="545,66 430,124 365,185"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2"
                />

                <text
                  x="22"
                  y="258"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#1E40AF"
                >
                  Arabian Sea Outfall
                </text>

                {/* Interactive Drain Nodes */}
                {enrichedNodes.map(({ node, prediction }) => {
                  const isSelected = node.id === selectedEntry.node.id;
                  const style = riskNodeColor(prediction.riskLevel);
                  return (
                    <g
                      key={node.id}
                      onClick={() => onSelectNode(node.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.id} ${node.name}, ${prediction.riskLevel} risk`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectNode(node.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          cx={node.mapX}
                          cy={node.mapY}
                          r={18}
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                        />
                      )}
                      <circle
                        cx={node.mapX}
                        cy={node.mapY}
                        r={11}
                        fill={style.fill}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={node.mapX}
                        y={node.mapY + 3.2}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="700"
                        fill="#FFFFFF"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {node.id.replace('ND-', '')}
                      </text>

                      {/* Label box */}
                      <rect
                        x={node.mapX - 46}
                        y={node.mapY + 14}
                        width={92}
                        height={24}
                        rx="3"
                        fill={isSelected ? '#1E3A8A' : '#FFFFFF'}
                        stroke={isSelected ? '#1E3A8A' : '#CBD5E1'}
                        strokeWidth="1"
                      />
                      <text
                        x={node.mapX}
                        y={node.mapY + 25}
                        textAnchor="middle"
                        fontSize="8.2"
                        fontWeight="700"
                        fill={isSelected ? '#FFFFFF' : '#0F172A'}
                      >
                        {node.name}
                      </text>
                      <text
                        x={node.mapX}
                        y={node.mapY + 34.5}
                        textAnchor="middle"
                        fontSize="7.3"
                        fontFamily="IBM Plex Mono, monospace"
                        fill={isSelected ? '#BFDBFE' : '#475569'}
                      >
                        {style.label} · {prediction.fillRatioPct}% full
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-600">
            <span>
              Trunk Lines: Western Subway Corridor · Central Railway Low-Points · Mithi Basin
            </span>
            <span className="font-mono tabular-nums text-[#1E3A8A]">
              Selected: {selectedEntry.node.id}
            </span>
          </div>
        </div>

        {/* Right: Selected Node Inspector */}
        <div className="lg:col-span-5 bg-white border border-blue-200/80 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <div className="text-[11px] font-mono text-slate-500">
                  {selectedEntry.node.id} · {selectedEntry.node.ward} ·{' '}
                  {selectedEntry.node.trunk}
                </div>
                <h2 className="text-[18px] font-bold text-slate-900 mt-0.5">
                  {selectedEntry.node.name}
                </h2>
              </div>
              <span
                className={`px-2 py-1 rounded text-[11px] font-bold font-mono border whitespace-nowrap shrink-0 ${riskBadgeStyle(
                  selectedEntry.prediction.riskLevel
                )}`}
              >
                {selectedEntry.prediction.riskLevel} RISK
              </span>
            </div>

            {/* 3 Sensor Telemetry Gauges */}
            <div className="mt-3.5 space-y-3">
              {/* Ultrasonic Level */}
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    Ultrasonic Water Level (JSN-SR04T)
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {selectedEntry.prediction.waterDepthCm} /{' '}
                    {selectedEntry.node.manholeDepthCm} cm (
                    {selectedEntry.prediction.fillRatioPct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-xs overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      selectedEntry.prediction.fillRatioPct >= 75
                        ? 'bg-red-600'
                        : selectedEntry.prediction.fillRatioPct >= 50
                        ? 'bg-amber-500'
                        : 'bg-[#2563EB]'
                    }`}
                    style={{ width: `${selectedEntry.prediction.fillRatioPct}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  Sensor gap to water: {selectedEntry.node.ultrasonicDistCm} cm
                </div>
              </div>

              {/* Water Flow Rate */}
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    Pipe Flow Rate (YF-S201)
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {selectedEntry.node.flowRateLpm.toFixed(1)} L/min
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-xs overflow-hidden">
                  <div
                    className="h-full bg-[#1E3A8A] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (selectedEntry.node.flowRateLpm / 30) * 100
                      )}%`,
                    }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  Expected storm baseline: {selectedEntry.prediction.expectedFlowLpm} L/min (Deficit:{' '}
                  {selectedEntry.prediction.flowDeficitPct}%)
                </div>
              </div>

              {/* Rainfall + Node Health */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2">
                  <div className="text-[10.5px] text-slate-500">Local Rain</div>
                  <div className="text-[14px] font-bold font-mono tabular-nums text-[#1E3A8A]">
                    {selectedEntry.node.rainfallMmHr} mm/hr
                  </div>
                </div>
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2">
                  <div className="text-[10.5px] text-slate-500">Blockage Prob.</div>
                  <div className="text-[14px] font-bold font-mono tabular-nums text-slate-900">
                    {selectedEntry.prediction.blockageProbabilityPct}%
                  </div>
                </div>
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2">
                  <div className="text-[10.5px] text-slate-500">Est. Overflow</div>
                  <div className="text-[14px] font-bold font-mono tabular-nums text-slate-900">
                    {selectedEntry.prediction.timeToOverflowMin
                      ? `~${selectedEntry.prediction.timeToOverflowMin} min`
                      : 'Safe'}
                  </div>
                </div>
              </div>
            </div>

            {/* AI / ML Reasoning Box */}
            <div className="mt-3.5 border border-blue-200 rounded-md bg-[#F8FBFF] p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A] mb-1">
                AI Diagnosis · {selectedEntry.prediction.diagnosis}
              </div>
              <p className="text-[12px] leading-relaxed text-slate-700">
                {selectedEntry.prediction.reasoning}
              </p>
              <p className="text-[11.5px] font-medium text-slate-900 mt-1.5">
                Action: {selectedEntry.prediction.recommendedAction}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDispatchCrew(selectedEntry.node.id)}
              disabled={selectedEntry.node.crewDispatched}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedEntry.node.crewDispatched
                  ? 'bg-slate-100 text-slate-500 cursor-not-allowed'
                  : 'bg-[#1E3A8A] text-white hover:bg-[#1D4ED8]'
              }`}
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {selectedEntry.node.crewDispatched
                  ? 'Crew Dispatched'
                  : 'Dispatch Cleaning Crew'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onClearDrain(selectedEntry.node.id)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold rounded-md border border-blue-300 text-[#1E3A8A] bg-white hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simulate Cleared</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Split: All Drain Nodes Table + Municipal Dispatch Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Drain Nodes Table */}
        <div className="lg:col-span-8 bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <h2 className="text-[15px] font-bold text-[#1E3A8A]">
              All Monitored Drain Nodes
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search node or ward..."
                  aria-label="Search drain nodes"
                  className="pl-8 pr-3 py-1.5 text-[12px] border border-slate-200 rounded-md focus:outline-none focus:border-blue-600 w-44"
                />
              </div>

              <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                {(['ALL', 'HIGH', 'MODERATE', 'LOW'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setRiskFilter(lvl)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                      riskFilter === lvl
                        ? 'bg-white text-[#1E3A8A] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl === 'ALL' ? 'All' : lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredNodes.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-md">
              <p className="text-[13px] text-slate-600 mb-2">
                No drain nodes match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRiskFilter('ALL');
                }}
                className="px-3 py-1.5 text-[12px] font-semibold text-[#1E3A8A] bg-blue-50 rounded hover:bg-blue-100 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-md">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-[#F8FBFF] border-b border-slate-200 text-slate-600">
                    <th className="py-2 px-3 font-semibold">Node</th>
                    <th className="py-2 px-3 font-semibold">Location</th>
                    <th className="py-2 px-3 font-semibold text-right">Fill</th>
                    <th className="py-2 px-3 font-semibold text-right">Flow</th>
                    <th className="py-2 px-3 font-semibold text-right">Rain</th>
                    <th className="py-2 px-3 font-semibold text-right">Clog %</th>
                    <th className="py-2 px-3 font-semibold">AI Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredNodes.map(({ node, prediction }) => {
                    const isSelected = node.id === selectedEntry.node.id;
                    return (
                      <tr
                        key={node.id}
                        onClick={() => onSelectNode(node.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-2 px-3 font-mono font-semibold text-[#1E3A8A]">
                          {node.id}
                        </td>
                        <td className="py-2 px-3">
                          <div className="font-semibold text-slate-900">
                            {node.name}
                          </div>
                          <div className="text-[10.5px] text-slate-500">
                            {node.ward}
                          </div>
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-800">
                          {prediction.fillRatioPct}%
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-800">
                          {node.flowRateLpm.toFixed(1)} L/m
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700">
                          {node.rainfallMmHr} mm/h
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                          {prediction.blockageProbabilityPct}%
                        </td>
                        <td className="py-2 px-3">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10.5px] font-bold font-mono border ${riskBadgeStyle(
                              prediction.riskLevel
                            )}`}
                          >
                            {prediction.riskLevel}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Municipal Dispatch & Alert Log */}
        <div className="lg:col-span-4 bg-white border border-blue-200/80 rounded-lg p-4 flex flex-col">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-3">
            <h2 className="text-[15px] font-bold text-[#1E3A8A] inline-flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              Municipal Alert &amp; Action Log
            </h2>
            <span className="text-[11px] font-mono tabular-nums text-slate-500">
              {dispatchLog.length} events
            </span>
          </div>

          {dispatchLog.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center text-[12px] text-slate-500">
              <p>No crews dispatched yet.</p>
              <p className="mt-1">
                Select any high-risk drain node and click{' '}
                <strong className="text-slate-700">Dispatch Cleaning Crew</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 overflow-y-auto max-h-72 pr-1">
              {dispatchLog.map((entry) => (
                <div
                  key={entry.id}
                  className="border border-slate-200 rounded-md p-2.5 bg-[#F8FBFF]"
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-mono font-bold text-[#1E3A8A]">
                      {entry.nodeId} · {entry.location}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {entry.timestamp}
                    </span>
                  </div>
                  <div className="text-[12px] font-semibold text-slate-900">
                    {entry.status}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">{entry.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
