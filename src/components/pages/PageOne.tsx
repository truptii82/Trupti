import type { SubmissionMeta } from '../../types';
import { ReactiveVsPredictiveDiagram } from '../diagrams/ReactiveVsPredictiveDiagram';
import {
  RainfallSchematic,
  UltrasonicSchematic,
  WaterFlowSchematic,
} from '../diagrams/SensorSchematics';

interface PageOneProps {
  meta: SubmissionMeta;
}

export function PageOne({ meta }: PageOneProps) {
  return (
    <section
      id="page-1"
      className="a4-sheet mx-auto shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-slate-200/90 px-[14mm] py-[11mm] flex flex-col justify-between"
      aria-label="Page 1: Project Overview, Problem Statement, Proposed Solution, and Sensors"
    >
      <div>
        {/* Masthead Top Blue Rule */}
        <div className="h-1.5 w-full bg-[#1E3A8A] rounded-xs mb-3.5" />

        {/* Concept Note Header */}
        <header className="border-b border-blue-200 pb-3 mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-medium tracking-wider uppercase text-blue-800 mb-1.5">
            <span>Project Code: WT02 · Engineering Concept Note</span>
            <span className="font-mono tabular-nums text-slate-500">
              Domain: AI &amp; Smart Urban IoT
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
            <div>
              <h1 className="text-[28px] leading-tight font-extrabold tracking-tight text-[#1E3A8A]">
                DRAINGUARD
              </h1>
              <p className="text-[14.5px] font-semibold text-slate-900 mt-0.5">
                AI-Based Prediction of Urban Flooding Due to Blocked Drains
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-[11.5px] font-semibold tracking-tight text-blue-700">
                Detect Early. Predict Smart. Prevent Urban Flooding.
              </p>
            </div>
          </div>

          {/* Unboxed Clean Submission Metadata Strip */}
          <div className="mt-2.5 pt-2 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-slate-600">
            <span>
              <strong className="text-slate-800 font-semibold">Submitted By:</strong>{' '}
              {meta.teamOrStudent}
            </span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>
              <strong className="text-slate-800 font-semibold">ID / Batch:</strong>{' '}
              <span className="font-mono tabular-nums">{meta.rollOrGroup}</span>
            </span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>
              <strong className="text-slate-800 font-semibold">Department:</strong>{' '}
              {meta.department}
            </span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>
              <strong className="text-slate-800 font-semibold">Date:</strong>{' '}
              <span className="tabular-nums">{meta.submissionDate}</span>
            </span>
          </div>
        </header>

        {/* Section 1: Problem Statement */}
        <section id="problem-statement" className="mb-4">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14px] font-bold text-[#1E3A8A]">
              1. Problem Statement
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              Urban Drainage Challenge
            </span>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1.5 text-[11.5px] leading-[1.45] text-slate-700 mb-2.5">
            <li className="flex items-start gap-2">
              <span className="text-blue-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="text-slate-900">Hidden Drain Blockages:</strong>{' '}
                Plastic waste, silt, fallen leaves, and debris clog underground
                stormwater drains without visible warning signs.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="text-slate-900">Reactive Detection:</strong>{' '}
                Municipal crews usually discover blocked drains only after roads
                and neighborhoods are already flooded.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="text-slate-900">Sudden Urban Waterlogging:</strong>{' '}
                Concrete roads prevent water absorption, causing even moderate rain
                to trigger rapid flash waterlogging near clogged manholes.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="text-slate-900">High Socio-Economic Cost:</strong>{' '}
                Flooded streets lead to traffic paralysis, vehicle and property
                damage, electrical hazards, and waterborne diseases.
              </span>
            </li>
          </ul>

          <ReactiveVsPredictiveDiagram />
        </section>

        {/* Section 2: Proposed Solution */}
        <section id="proposed-solution" className="mb-4">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14px] font-bold text-[#1E3A8A]">
              2. Proposed Solution Using AI and IoT
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              Predictive Early Warning
            </span>
          </div>

          <p className="text-[11.5px] leading-[1.48] text-slate-700 mb-2">
            DrainGuard turns passive urban drains into intelligent monitoring nodes.
            By combining compact IoT sensors with a Machine Learning prediction model,
            the system identifies <strong className="text-slate-900">clogging patterns early</strong>{' '}
            and alerts city teams before water spills onto roads.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="border border-blue-200 rounded-md p-2.5 bg-[#F8FBFF]">
              <h3 className="text-[11.5px] font-bold text-[#1E3A8A] mb-0.5">
                01. Continuous Multi-Sensor Monitoring
              </h3>
              <p className="text-[11px] leading-[1.42] text-slate-700">
                Tracks drain water depth, pipe flow speed, and local rainfall
                simultaneously inside critical flood-prone manholes.
              </p>
            </div>
            <div className="border border-blue-200 rounded-md p-2.5 bg-[#F8FBFF]">
              <h3 className="text-[11.5px] font-bold text-[#1E3A8A] mb-0.5">
                02. Low-Cost ESP32 Edge Telemetry
              </h3>
              <p className="text-[11px] leading-[1.42] text-slate-700">
                An ESP32 microcontroller samples sensor signals, filters noise, and
                transmits readings over Wi-Fi every <span className="font-mono tabular-nums">30 s</span>.
              </p>
            </div>
            <div className="border border-blue-200 rounded-md p-2.5 bg-[#F8FBFF]">
              <h3 className="text-[11.5px] font-bold text-[#1E3A8A] mb-0.5">
                03. AI Blockage vs. Rain Classification
              </h3>
              <p className="text-[11px] leading-[1.42] text-slate-700">
                ML model compares rising water level against dropping flow rate to
                separate normal heavy rain from an actual drain blockage.
              </p>
            </div>
            <div className="border border-blue-200 rounded-md p-2.5 bg-[#F8FBFF]">
              <h3 className="text-[11.5px] font-bold text-[#1E3A8A] mb-0.5">
                04. Actionable Dashboard &amp; Instant Alerts
              </h3>
              <p className="text-[11px] leading-[1.42] text-slate-700">
                Displays live flood risk zones (Low, Moderate, High) on a map and
                sends SMS/app alerts with exact drain coordinates.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Sensors */}
        <section id="sensors">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14px] font-bold text-[#1E3A8A]">
              3. Sensor Suite &amp; Hardware Roles
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              3-Parameter Sensing
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {/* Ultrasonic Sensor */}
            <div className="border border-blue-200 rounded-md bg-white p-2.5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-blue-700 mb-0.5">
                  3.1 · JSN-SR04T (Waterproof)
                </div>
                <h3 className="text-[12px] font-bold text-[#1E3A8A] mb-1">
                  Ultrasonic Sensor
                </h3>
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-1 mb-1.5">
                  <UltrasonicSchematic />
                </div>
                <ul className="space-y-1 text-[10.5px] leading-[1.38] text-slate-700">
                  <li>
                    <strong className="text-slate-900">Measures:</strong> Distance to
                    water surface (<span className="font-mono tabular-nums">20–450 cm</span>).
                  </li>
                  <li>
                    <strong className="text-slate-900">Principle:</strong> Non-contact
                    sound echo time-of-flight under manhole lid.
                  </li>
                  <li>
                    <strong className="text-slate-900">Role:</strong> Detects abnormal
                    water level rise before street overflow.
                  </li>
                </ul>
              </div>
            </div>

            {/* Water Flow Sensor */}
            <div className="border border-blue-200 rounded-md bg-white p-2.5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-blue-700 mb-0.5">
                  3.2 · YF-S201 (Hall-Effect)
                </div>
                <h3 className="text-[12px] font-bold text-[#1E3A8A] mb-1">
                  Water Flow Sensor
                </h3>
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-1 mb-1.5">
                  <WaterFlowSchematic />
                </div>
                <ul className="space-y-1 text-[10.5px] leading-[1.38] text-slate-700">
                  <li>
                    <strong className="text-slate-900">Measures:</strong> Drain flow
                    rate (<span className="font-mono tabular-nums">1–30 L/min</span>).
                  </li>
                  <li>
                    <strong className="text-slate-900">Principle:</strong> Internal
                    rotor generates Hall-effect pulses per liter.
                  </li>
                  <li>
                    <strong className="text-slate-900">Role:</strong> Sudden drop in
                    flow flags a silt or plastic clog early.
                  </li>
                </ul>
              </div>
            </div>

            {/* Rainfall Sensor */}
            <div className="border border-blue-200 rounded-md bg-white p-2.5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-blue-700 mb-0.5">
                  3.3 · Tipping Bucket / YL-83
                </div>
                <h3 className="text-[12px] font-bold text-[#1E3A8A] mb-1">
                  Rainfall Sensor
                </h3>
                <div className="bg-[#F8FBFF] border border-blue-100 rounded p-1 mb-1.5">
                  <RainfallSchematic />
                </div>
                <ul className="space-y-1 text-[10.5px] leading-[1.38] text-slate-700">
                  <li>
                    <strong className="text-slate-900">Measures:</strong> Local rain
                    intensity (<span className="font-mono tabular-nums">mm/hr</span>).
                  </li>
                  <li>
                    <strong className="text-slate-900">Principle:</strong> Calibrated
                    bucket pulses or raindrop resistance level.
                  </li>
                  <li>
                    <strong className="text-slate-900">Role:</strong> Gives AI weather
                    context to prevent false flood alarms.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Page 1 Footer */}
      <footer className="pt-2.5 mt-3 border-t border-blue-200 flex items-center justify-between text-[10px] text-slate-500">
        <span>WT02 – DrainGuard · First-Year Engineering Concept Note</span>
        <span className="font-mono tabular-nums font-medium text-blue-900">
          Page 1 of 3
        </span>
      </footer>
    </section>
  );
}
