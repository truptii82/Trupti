import { useState } from 'react';
import { MindMapDiagram } from '../diagrams/MindMapDiagram';
import {
  RainfallSchematic,
  UltrasonicSchematic,
  WaterFlowSchematic,
} from '../diagrams/SensorSchematics';

interface StageSpec {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  interfaceSpec: string;
  details: string[];
}

const PIPELINE_STAGES: StageSpec[] = [
  {
    id: 'sensors',
    step: '01',
    title: 'Sensors',
    subtitle: 'Ultrasonic · Flow · Rain',
    interfaceSpec: 'GPIO 5/18 (Trigger/Echo) · GPIO 4 (Pulse IRQ) · ADC34',
    details: [
      'JSN-SR04T waterproof ultrasonic transducer mounted beneath manhole cover measures water distance (20–450 cm).',
      'YF-S201 Hall-effect rotor sensor inside the pipe counts pulses proportional to flow rate (1–30 L/min).',
      'Tipping-bucket / YL-83 rainfall sensor records local precipitation intensity (mm/hr).',
    ],
  },
  {
    id: 'esp32',
    step: '02',
    title: 'ESP32 MCU',
    subtitle: 'Edge Sampling & Filtering',
    interfaceSpec: 'Dual-core 240 MHz · 3.3V Logic · 30s Sampling Window',
    details: [
      'Reads ultrasonic echo duration and converts it to water column height above drain floor.',
      'Applies median filtering across 5 consecutive samples to reject splash and debris noise.',
      'Packages cleaned telemetry into a compact JSON payload with node ID and battery health.',
    ],
  },
  {
    id: 'wifi',
    step: '03',
    title: 'Wi-Fi Telemetry',
    subtitle: '2.4 GHz MQTT / HTTPS',
    interfaceSpec: 'IEEE 802.11 b/g/n · TLS Encrypted Payload',
    details: [
      'Uses ESP32 built-in Wi-Fi transceiver to connect to municipal hotspot or cellular gateway.',
      'Streams lightweight JSON packets (~220 bytes) every 30 seconds to minimize power draw.',
      'Supports local ring-buffer retry if Wi-Fi signal drops during heavy storms.',
    ],
  },
  {
    id: 'ai-model',
    step: '04',
    title: 'AI / ML Model',
    subtitle: 'Multi-Sensor Fusion',
    interfaceSpec: 'Feature Vector: [Depth, Flow, Rain, Rise Rate]',
    details: [
      'Compares observed pipe flow against expected storm discharge baseline for current rainfall.',
      'Detects hidden blockages when water rises rapidly while pipe flow drops abnormally.',
      'Prevents false alarms during heavy rain when the drain is actively clearing water.',
    ],
  },
  {
    id: 'prediction',
    step: '05',
    title: 'Flood Risk Prediction',
    subtitle: 'Low · Moderate · High',
    interfaceSpec: 'Time-to-Overflow Estimator (minutes)',
    details: [
      'Computes blockage confidence percentage (0–99%) and remaining manhole headroom.',
      'Predicts minutes remaining until street overflow under current inflow minus outflow rate.',
      'Classifies drain state into Low, Moderate, or High Risk tiers.',
    ],
  },
  {
    id: 'dashboard',
    step: '06',
    title: 'Dashboard & Alerts',
    subtitle: 'City Map & Crew Dispatch',
    interfaceSpec: 'Web Console · SMS / App Push Notification',
    details: [
      'Highlights clogged nodes on the ward topology map with exact manhole coordinates.',
      'Triggers instant alerts to municipal sanitation crews before water reaches road level.',
      'Logs crew dispatch and clearance timestamps for monsoon audit planning.',
    ],
  },
];

export function ArchitectureView() {
  const [selectedStageId, setSelectedStageId] = useState<string>('sensors');
  const activeStage =
    PIPELINE_STAGES.find((s) => s.id === selectedStageId) || PIPELINE_STAGES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
      {/* Page Title */}
      <div>
        <div className="text-[12px] text-slate-500 mb-1">
          <span className="font-semibold text-[#1E3A8A]">
            System Blueprint &amp; Hardware Architecture
          </span>
          <span aria-hidden="true"> · </span>
          <span>Click any pipeline stage to inspect engineering specifications</span>
        </div>
        <h1 className="text-[24px] md:text-[28px] font-bold tracking-tight text-slate-900">
          DrainGuard IoT &amp; AI Architecture
        </h1>
      </div>

      {/* Interactive 6-Stage Pipeline Explorer */}
      <div className="bg-white border border-blue-200/80 rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[15px] font-bold text-[#1E3A8A]">
            End-to-End Pipeline: Sensors → ESP32 → Wi-Fi → AI/ML → Risk Prediction → Dashboard
          </h2>
          <span className="text-[11px] font-mono text-slate-500">
            Interactive Stage Inspector
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
          {PIPELINE_STAGES.map((stage) => {
            const isSelected = stage.id === selectedStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                    : 'bg-[#F8FBFF] border-blue-200 text-slate-900 hover:border-blue-400'
                }`}
              >
                <div
                  className={`text-[10px] font-mono font-bold mb-1 ${
                    isSelected ? 'text-blue-200' : 'text-blue-700'
                  }`}
                >
                  STAGE {stage.step}
                </div>
                <div className="text-[13px] font-bold leading-snug">
                  {stage.title}
                </div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    isSelected ? 'text-blue-100' : 'text-slate-600'
                  }`}
                >
                  {stage.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Engineering Details */}
        <div className="border border-blue-200 rounded-md bg-[#F8FBFF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-blue-200/70 mb-2.5">
            <h3 className="text-[15px] font-bold text-[#1E3A8A]">
              Stage {activeStage.step} · {activeStage.title} ({activeStage.subtitle})
            </h3>
            <span className="text-[11.5px] font-mono text-blue-800">
              {activeStage.interfaceSpec}
            </span>
          </div>
          <ul className="space-y-1.5 text-[13px] text-slate-700">
            {activeStage.details.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3 Sensor Hardware Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[11px] font-mono text-blue-700 mb-0.5">
            JSN-SR04T · Waterproof
          </div>
          <h3 className="text-[15px] font-bold text-[#1E3A8A] mb-2">
            Ultrasonic Water Level Sensor
          </h3>
          <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2 mb-3">
            <UltrasonicSchematic />
          </div>
          <p className="text-[12.5px] leading-relaxed text-slate-700">
            Mounted under the manhole cover to measure non-contact distance (
            <span className="font-mono tabular-nums">20–450 cm</span>) to the
            water surface and detect rising water accumulation early.
          </p>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[11px] font-mono text-blue-700 mb-0.5">
            YF-S201 · Hall-Effect Rotor
          </div>
          <h3 className="text-[15px] font-bold text-[#1E3A8A] mb-2">
            Water Flow Rate Sensor
          </h3>
          <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2 mb-3">
            <WaterFlowSchematic />
          </div>
          <p className="text-[12.5px] leading-relaxed text-slate-700">
            Measures active pipe discharge (
            <span className="font-mono tabular-nums">1–30 L/min</span>). A sharp
            drop in flow while water rises indicates an underground plastic or
            silt obstruction.
          </p>
        </div>

        <div className="bg-white border border-blue-200/80 rounded-lg p-4">
          <div className="text-[11px] font-mono text-blue-700 mb-0.5">
            Tipping Bucket / YL-83
          </div>
          <h3 className="text-[15px] font-bold text-[#1E3A8A] mb-2">
            Rainfall Intensity Sensor
          </h3>
          <div className="bg-[#F8FBFF] border border-blue-100 rounded p-2 mb-3">
            <RainfallSchematic />
          </div>
          <p className="text-[12.5px] leading-relaxed text-slate-700">
            Captures local rain rate (
            <span className="font-mono tabular-nums">mm/hr</span>), giving the AI
            model essential weather context to separate normal monsoon flow from
            blocked-drain buildup.
          </p>
        </div>
      </div>

      {/* Project Mind Map */}
      <div className="bg-white border border-blue-200/80 rounded-lg p-5">
        <MindMapDiagram />
      </div>
    </div>
  );
}
