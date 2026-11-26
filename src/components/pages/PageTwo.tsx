import { MindMapDiagram } from '../diagrams/MindMapDiagram';
import { SystemArchitectureDiagram } from '../diagrams/SystemArchitectureDiagram';

export function PageTwo() {
  const pipelineStages = [
    {
      stage: '1. Sensors',
      input: 'Water depth, flow pulses, rain',
      action: 'Convert physical drain conditions into electrical signals',
      output: 'Analog & digital readings',
    },
    {
      stage: '2. ESP32 MCU',
      input: 'GPIO / ADC sensor pins',
      action: 'Samples data every 30 s, removes noise & averages values',
      output: 'Clean JSON data packet',
    },
    {
      stage: '3. Wi-Fi Link',
      input: 'JSON packet from ESP32',
      action: 'Connects via 2.4 GHz Wi-Fi using MQTT or HTTPS protocol',
      output: 'Cloud database stream',
    },
    {
      stage: '4. AI / ML Model',
      input: 'Level + Flow + Rain + History',
      action: 'Classifies normal storm flow vs. blocked-drain buildup',
      output: 'Blockage probability (%)',
    },
    {
      stage: '5. Flood Prediction',
      input: 'ML score & rise rate',
      action: 'Assigns Low, Moderate, or High flood risk + time-to-overflow',
      output: 'Actionable risk level',
    },
    {
      stage: '6. Dashboard & Alerts',
      input: 'Risk level + Drain GPS ID',
      action: 'Updates city live map & triggers SMS/App alerts to engineers',
      output: 'Rapid drain clearance',
    },
  ];

  const decisionMatrix = [
    {
      rainfall: 'Heavy Rain',
      waterLevel: 'High & Steady',
      flowRate: 'High Flow',
      diagnosis: 'Normal Storm Runoff',
      risk: 'LOW · Monitor Only',
      riskClass: 'text-blue-800 bg-blue-50',
    },
    {
      rainfall: 'Light / No Rain',
      waterLevel: 'Rising Steadily',
      flowRate: 'Near Zero / Dropping',
      diagnosis: 'Drain Blockage Forming',
      risk: 'MODERATE · Inspect & Clean',
      riskClass: 'text-amber-800 bg-amber-50',
    },
    {
      rainfall: 'Moderate / Heavy Rain',
      waterLevel: 'Rising Rapidly',
      flowRate: 'Severely Blocked',
      diagnosis: 'Imminent Overflow',
      risk: 'HIGH · Urgent Dispatch',
      riskClass: 'text-red-800 bg-red-50',
    },
  ];

  return (
    <section
      id="page-2"
      className="a4-sheet mx-auto shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-slate-200/90 px-[14mm] py-[11mm] flex flex-col justify-between"
      aria-label="Page 2: System Architecture and Project Mind Map"
    >
      <div>
        {/* Running Page Header */}
        <header className="border-b-2 border-[#1E3A8A] pb-2 mb-4 flex items-center justify-between text-[10px]">
          <span className="font-bold tracking-wider uppercase text-[#1E3A8A]">
            WT02 – DRAINGUARD · AI-Based Prediction of Urban Flooding
          </span>
          <span className="font-mono text-slate-500 uppercase">
            Architecture &amp; Mind Map
          </span>
        </header>

        {/* Section 4: System Architecture */}
        <section id="architecture" className="mb-4">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14.5px] font-bold text-[#1E3A8A]">
              4. System Architecture
            </h2>
            <span className="text-[10px] font-mono text-slate-500">
              Sensors → ESP32 → Wi-Fi → AI/ML → Prediction → Dashboard
            </span>
          </div>

          <p className="text-[11.5px] leading-[1.45] text-slate-700 mb-2.5">
            The DrainGuard architecture links underground field hardware to cloud
            Artificial Intelligence in six sequential stages. Real-time sensor
            fusion ensures reliable early flood prediction with minimal power and
            bandwidth usage.
          </p>

          <SystemArchitectureDiagram />

          {/* 6-Stage Breakdown Table */}
          <div className="mt-3 border border-blue-200 rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-[10.5px]">
              <thead>
                <tr className="bg-[#1E3A8A] text-white">
                  <th className="py-1.5 px-2.5 font-semibold w-[18%]">Stage</th>
                  <th className="py-1.5 px-2.5 font-semibold w-[22%]">Input</th>
                  <th className="py-1.5 px-2.5 font-semibold w-[38%]">Core Function</th>
                  <th className="py-1.5 px-2.5 font-semibold w-[22%]">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100">
                {pipelineStages.map((row, idx) => (
                  <tr
                    key={row.stage}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFF]'}
                  >
                    <td className="py-1.5 px-2.5 font-semibold text-[#1E3A8A]">
                      {row.stage}
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-600">{row.input}</td>
                    <td className="py-1.5 px-2.5 text-slate-700">{row.action}</td>
                    <td className="py-1.5 px-2.5 font-medium text-slate-900">
                      {row.output}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* AI Decision Matrix */}
          <div className="mt-3">
            <h3 className="text-[11.5px] font-bold text-[#1E3A8A] mb-1.5">
              4.1 How the AI/ML Model Distinguishes Blockage from Heavy Rain
            </h3>
            <div className="border border-blue-200 rounded-md overflow-hidden">
              <table className="w-full text-left border-collapse text-[10.2px]">
                <thead>
                  <tr className="bg-[#EFF6FF] text-[#1E3A8A] border-b border-blue-200">
                    <th className="py-1.5 px-2.5 font-semibold">Rainfall</th>
                    <th className="py-1.5 px-2.5 font-semibold">Ultrasonic Level</th>
                    <th className="py-1.5 px-2.5 font-semibold">Water Flow Rate</th>
                    <th className="py-1.5 px-2.5 font-semibold">AI Diagnosis</th>
                    <th className="py-1.5 px-2.5 font-semibold">Alert Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 bg-white">
                  {decisionMatrix.map((row) => (
                    <tr key={row.diagnosis}>
                      <td className="py-1.5 px-2.5 text-slate-700">{row.rainfall}</td>
                      <td className="py-1.5 px-2.5 text-slate-700">{row.waterLevel}</td>
                      <td className="py-1.5 px-2.5 text-slate-700">{row.flowRate}</td>
                      <td className="py-1.5 px-2.5 font-semibold text-slate-900">
                        {row.diagnosis}
                      </td>
                      <td className="py-1.5 px-2.5">
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[9.5px] font-semibold font-mono ${row.riskClass}`}
                        >
                          {row.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 5: Mind Map */}
        <section id="mind-map">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14.5px] font-bold text-[#1E3A8A]">
              5. Project Mind Map
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              Holistic System Overview
            </span>
          </div>

          <MindMapDiagram />
        </section>
      </div>

      {/* Page 2 Footer */}
      <footer className="pt-2.5 mt-3 border-t border-blue-200 flex items-center justify-between text-[10px] text-slate-500">
        <span>WT02 – DrainGuard · First-Year Engineering Concept Note</span>
        <span className="font-mono tabular-nums font-medium text-blue-900">
          Page 2 of 3
        </span>
      </footer>
    </section>
  );
}
