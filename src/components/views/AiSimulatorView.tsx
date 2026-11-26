import { useMemo, useState } from 'react';
import { predictFloodRisk } from '../../data/drainNodes';

const SIM_PRESETS = [
  {
    label: 'Heavy Rain · Clear Drain',
    dist: 120,
    flow: 23.5,
    rain: 55,
  },
  {
    label: 'Early Plastic Clog',
    dist: 88,
    flow: 6.2,
    rain: 24,
  },
  {
    label: 'Critical Overflow Risk',
    dist: 34,
    flow: 2.5,
    rain: 62,
  },
  {
    label: 'Dry Weather Silt Buildup',
    dist: 105,
    flow: 1.8,
    rain: 2,
  },
];

export function AiSimulatorView() {
  const manholeDepthCm = 220;
  const [ultrasonicDistCm, setUltrasonicDistCm] = useState(88);
  const [flowRateLpm, setFlowRateLpm] = useState(6.2);
  const [rainfallMmHr, setRainfallMmHr] = useState(24);

  const prediction = useMemo(
    () =>
      predictFloodRisk(
        ultrasonicDistCm,
        manholeDepthCm,
        flowRateLpm,
        rainfallMmHr
      ),
    [ultrasonicDistCm, flowRateLpm, rainfallMmHr]
  );

  // Build 30-minute water depth projection (Current Flow vs Healthy Cleared Flow)
  const projection = useMemo(() => {
    const inflowPerMin = 0.4 + rainfallMmHr * 0.085;
    const currentOutflowPerMin = flowRateLpm * 0.16;
    const healthyOutflowPerMin = prediction.expectedFlowLpm * 0.16;

    const steps = [0, 5, 10, 15, 20, 25, 30];
    return steps.map((min) => {
      const currentDepth = Math.max(
        0,
        Math.min(
          manholeDepthCm + 25,
          prediction.waterDepthCm + (inflowPerMin - currentOutflowPerMin) * min
        )
      );
      const healthyDepth = Math.max(
        0,
        Math.min(
          manholeDepthCm + 10,
          prediction.waterDepthCm + (inflowPerMin - healthyOutflowPerMin) * min
        )
      );
      return {
        min,
        currentDepth: Number(currentDepth.toFixed(1)),
        healthyDepth: Number(healthyDepth.toFixed(1)),
      };
    });
  }, [
    rainfallMmHr,
    flowRateLpm,
    prediction.expectedFlowLpm,
    prediction.waterDepthCm,
  ]);

  const toChartCoords = (min: number, depth: number) => {
    const x = 44 + (min / 30) * 536;
    const clamped = Math.max(0, Math.min(240, depth));
    const y = 175 - (clamped / 240) * 145;
    return { x, y };
  };

  const currentLinePoints = projection
    .map((p) => {
      const c = toChartCoords(p.min, p.currentDepth);
      return `${c.x},${c.y}`;
    })
    .join(' ');

  const healthyLinePoints = projection
    .map((p) => {
      const c = toChartCoords(p.min, p.healthyDepth);
      return `${c.x},${c.y}`;
    })
    .join(' ');

  const overflowY = toChartCoords(0, manholeDepthCm).y;

  const esp32Payload = JSON.stringify(
    {
      project: 'WT02-DRAINGUARD',
      node_id: 'ND-SIM-01',
      sensors: {
        ultrasonic_dist_cm: ultrasonicDistCm,
        water_depth_cm: prediction.waterDepthCm,
        flow_rate_lpm: Number(flowRateLpm.toFixed(1)),
        rainfall_mm_hr: rainfallMmHr,
      },
      ml_inference: {
        blockage_prob_pct: prediction.blockageProbabilityPct,
        risk_level: prediction.riskLevel,
        est_overflow_min: prediction.timeToOverflowMin,
      },
    },
    null,
    2
  );

  const riskBoxColor =
    prediction.riskLevel === 'HIGH'
      ? 'bg-red-50 border-red-200 text-red-900'
      : prediction.riskLevel === 'MODERATE'
      ? 'bg-amber-50 border-amber-200 text-amber-900'
      : 'bg-emerald-50 border-emerald-200 text-emerald-900';

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-5">
      {/* Header & Preset Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="text-[12px] text-slate-500 mb-1">
            <span className="font-semibold text-[#1E3A8A]">
              Interactive Engineering Sandbox
            </span>
            <span aria-hidden="true"> · </span>
            <span>Test multi-sensor fusion &amp; ESP32 telemetry inference</span>
          </div>
          <h1 className="text-[24px] md:text-[28px] font-bold tracking-tight text-slate-900">
            AI Blockage &amp; Flood Prediction Simulator
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-blue-200 rounded-md">
          {SIM_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setUltrasonicDistCm(preset.dist);
                setFlowRateLpm(preset.flow);
                setRainfallMmHr(preset.rain);
              }}
              className="px-2.5 py-1.5 text-[12px] font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#1E3A8A] rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Simulator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Sensor Sliders + ESP32 JSON Packet */}
        <div className="lg:col-span-5 bg-white border border-blue-200/80 rounded-lg p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h2 className="text-[15px] font-bold text-[#1E3A8A] border-b border-slate-100 pb-2">
              1. Adjust Live Sensor Inputs (Manhole Depth: 220 cm)
            </h2>

            {/* Ultrasonic Slider */}
            <div>
              <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                <label htmlFor="sim-ultrasonic" className="font-semibold text-slate-800">
                  Ultrasonic Distance from Cover (JSN-SR04T)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#1E3A8A]">
                  {ultrasonicDistCm} cm (Depth: {prediction.waterDepthCm} cm)
                </span>
              </div>
              <input
                id="sim-ultrasonic"
                type="range"
                min={15}
                max={205}
                value={ultrasonicDistCm}
                onChange={(e) => setUltrasonicDistCm(Number(e.target.value))}
                className="w-full accent-[#1E3A8A] cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] font-mono text-slate-500 mt-0.5">
                <span>15 cm (Near Overflow)</span>
                <span>205 cm (Empty Drain)</span>
              </div>
            </div>

            {/* Water Flow Slider */}
            <div>
              <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                <label htmlFor="sim-flow" className="font-semibold text-slate-800">
                  Water Flow Rate (YF-S201 Hall Sensor)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#1E3A8A]">
                  {flowRateLpm.toFixed(1)} L/min
                </span>
              </div>
              <input
                id="sim-flow"
                type="range"
                min={0}
                max={30}
                step={0.5}
                value={flowRateLpm}
                onChange={(e) => setFlowRateLpm(Number(e.target.value))}
                className="w-full accent-[#1E3A8A] cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] font-mono text-slate-500 mt-0.5">
                <span>0.0 L/min (Blocked)</span>
                <span>30.0 L/min (Peak Discharge)</span>
              </div>
            </div>

            {/* Rainfall Intensity Slider */}
            <div>
              <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                <label htmlFor="sim-rain" className="font-semibold text-slate-800">
                  Rainfall Intensity (Rain Gauge)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#1E3A8A]">
                  {rainfallMmHr} mm/hr
                </span>
              </div>
              <input
                id="sim-rain"
                type="range"
                min={0}
                max={90}
                value={rainfallMmHr}
                onChange={(e) => setRainfallMmHr(Number(e.target.value))}
                className="w-full accent-[#1E3A8A] cursor-pointer"
              />
              <div className="flex justify-between text-[10.5px] font-mono text-slate-500 mt-0.5">
                <span>0 mm/hr (Dry)</span>
                <span>90 mm/hr (Cloudburst)</span>
              </div>
            </div>
          </div>

          {/* Live ESP32 JSON Telemetry Inspector */}
          <div>
            <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-700 mb-1.5">
              <span>ESP32 Wi-Fi JSON Packet Preview</span>
              <span className="font-mono text-blue-700">HTTPS / MQTT</span>
            </div>
            <pre className="bg-slate-900 text-blue-100 rounded-md p-3 text-[11px] leading-relaxed font-mono overflow-x-auto">
              {esp32Payload}
            </pre>
          </div>
        </div>

        {/* Right: AI Output + 30-Minute Forecast Chart */}
        <div className="lg:col-span-7 bg-white border border-blue-200/80 rounded-lg p-5 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-[15px] font-bold text-[#1E3A8A] border-b border-slate-100 pb-2 mb-3">
              2. AI/ML Prediction Output &amp; Feature Evaluation
            </h2>

            {/* Primary Diagnosis Callout */}
            <div className={`border rounded-md p-3.5 mb-4 ${riskBoxColor}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="text-[14px] font-bold">
                  {prediction.riskLevel} RISK · {prediction.diagnosis}
                </span>
                <span className="font-mono tabular-nums text-[12px] font-bold">
                  Blockage Confidence: {prediction.blockageProbabilityPct}%
                </span>
              </div>
              <p className="text-[12.5px] leading-relaxed">{prediction.reasoning}</p>
            </div>

            {/* 4 Model Feature Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
              <div className="border border-blue-100 bg-[#F8FBFF] rounded p-2.5">
                <div className="text-[11px] text-slate-500">Drain Fill Ratio</div>
                <div className="text-[17px] font-bold font-mono tabular-nums text-[#1E3A8A]">
                  {prediction.fillRatioPct}%
                </div>
              </div>
              <div className="border border-blue-100 bg-[#F8FBFF] rounded p-2.5">
                <div className="text-[11px] text-slate-500">Expected Flow</div>
                <div className="text-[17px] font-bold font-mono tabular-nums text-slate-900">
                  {prediction.expectedFlowLpm} L/m
                </div>
              </div>
              <div className="border border-blue-100 bg-[#F8FBFF] rounded p-2.5">
                <div className="text-[11px] text-slate-500">Flow Deficit</div>
                <div className="text-[17px] font-bold font-mono tabular-nums text-slate-900">
                  {prediction.flowDeficitPct}%
                </div>
              </div>
              <div className="border border-blue-100 bg-[#F8FBFF] rounded p-2.5">
                <div className="text-[11px] text-slate-500">Time to Overflow</div>
                <div className="text-[17px] font-bold font-mono tabular-nums text-[#1E3A8A]">
                  {prediction.timeToOverflowMin
                    ? `${prediction.timeToOverflowMin} min`
                    : 'No Risk'}
                </div>
              </div>
            </div>
          </div>

          {/* 30-Minute Water Depth Projection Chart */}
          <div className="border border-blue-100 rounded-md bg-[#F8FBFF] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[12px] font-bold text-[#1E3A8A]">
                30-Minute Water Depth Trajectory (Current vs. Unblocked Drain)
              </span>
              <div className="flex items-center gap-4 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#1E3A8A] inline-block" />
                  Current Projected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#16A34A] inline-block" />
                  If Cleared
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 600 205"
              className="w-full h-auto"
              role="img"
              aria-label="30 minute drain water depth trajectory chart"
            >
              {/* Y-axis gridlines */}
              {[0, 60, 120, 180, 220].map((val) => {
                const { y } = toChartCoords(0, val);
                return (
                  <g key={val}>
                    <line
                      x1="44"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke={val === 220 ? '#DC2626' : '#DCE7F7'}
                      strokeWidth={val === 220 ? '1.3' : '0.8'}
                      strokeDasharray={val === 220 ? '4 3' : undefined}
                    />
                    <text
                      x="38"
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={val === 220 ? '#B91C1C' : '#64748B'}
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              <text
                x="578"
                y={overflowY - 5}
                textAnchor="end"
                fontSize="9"
                fontWeight="700"
                fill="#B91C1C"
                fontFamily="IBM Plex Mono, monospace"
              >
                OVERFLOW THRESHOLD (220 cm)
              </text>

              {/* X-axis labels */}
              {projection.map((p) => {
                const { x } = toChartCoords(p.min, 0);
                return (
                  <text
                    key={p.min}
                    x={x}
                    y="193"
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#64748B"
                  >
                    +{p.min}m
                  </text>
                );
              })}

              {/* Healthy Cleared Line */}
              <polyline
                points={healthyLinePoints}
                fill="none"
                stroke="#16A34A"
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* Current Projected Line */}
              <polyline
                points={currentLinePoints}
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="2.5"
              />

              {projection.map((p) => {
                const c = toChartCoords(p.min, p.currentDepth);
                return (
                  <circle
                    key={p.min}
                    cx={c.x}
                    cy={c.y}
                    r="3.2"
                    fill="#1E3A8A"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
