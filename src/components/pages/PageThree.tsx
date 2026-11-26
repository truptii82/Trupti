import type { SubmissionMeta } from '../../types';

interface PageThreeProps {
  meta: SubmissionMeta;
}

export function PageThree({ meta }: PageThreeProps) {
  const impacts = [
    {
      index: '01',
      title: 'Proactive Maintenance Before Floods',
      desc: 'Shifts municipal operations from reactive emergency pumping to targeted pre-flood cleaning of clogged manholes.',
    },
    {
      index: '02',
      title: 'Reduced Traffic & Economic Loss',
      desc: 'Prevents sudden waterlogging on busy roads, underpasses, and commercial zones, saving commute hours and property.',
    },
    {
      index: '03',
      title: 'Improved Public Health & Safety',
      desc: 'Minimizes stagnant stormwater overflow, reducing mosquito breeding, waterborne illnesses, and live-wire hazards.',
    },
    {
      index: '04',
      title: 'Data-Driven Urban Planning',
      desc: 'Long-term sensor logs reveal recurring blockage hotspots so city engineers can redesign weak drainage segments.',
    },
  ];

  const applications = [
    {
      area: 'Municipal Corporations & Smart Cities',
      detail: 'City-wide ward monitoring dashboard to prioritize sanitation teams before monsoon downpours.',
    },
    {
      area: 'Road Underpasses & Railway Bridges',
      detail: 'Triggers automated roadside warning displays when water begins accumulating inside low-lying drains.',
    },
    {
      area: 'University Campuses & Tech Parks',
      detail: 'Protects large institutional campuses, basements, and parking structures from localized flash waterlogging.',
    },
    {
      area: 'Disaster Management Authorities',
      detail: 'Integrates live drain-risk heatmaps with weather forecasts for rapid emergency response routing.',
    },
  ];

  const bomItems = [
    {
      part: 'ESP32 DevKit V1 (Wi-Fi + BLE MCU)',
      role: 'Reads sensors & sends cloud telemetry',
      qty: '1',
      cost: '₹450',
    },
    {
      part: 'JSN-SR04T Waterproof Ultrasonic Sensor',
      role: 'Measures drain water depth safely',
      qty: '1',
      cost: '₹380',
    },
    {
      part: 'YF-S201 Hall-Effect Water Flow Sensor',
      role: 'Tracks pipe flow velocity & drop-offs',
      qty: '1',
      cost: '₹260',
    },
    {
      part: 'Rainfall Detection / Tipping Sensor',
      role: 'Supplies real-time rain intensity context',
      qty: '1',
      cost: '₹180',
    },
    {
      part: 'IP67 Enclosure, Power & Wiring',
      role: 'Moisture protection & 5V battery/solar supply',
      qty: '1 Set',
      cost: '₹430',
    },
  ];

  return (
    <section
      id="page-3"
      className="a4-sheet mx-auto shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-slate-200/90 px-[14mm] py-[11mm] flex flex-col justify-between"
      aria-label="Page 3: Expected Impact, Applications, Feasibility, and Conclusion"
    >
      <div>
        {/* Running Page Header */}
        <header className="border-b-2 border-[#1E3A8A] pb-2 mb-4 flex items-center justify-between text-[10px]">
          <span className="font-bold tracking-wider uppercase text-[#1E3A8A]">
            WT02 – DRAINGUARD · AI-Based Prediction of Urban Flooding
          </span>
          <span className="font-mono text-slate-500 uppercase">
            Impact, Applications &amp; Conclusion
          </span>
        </header>

        {/* Section 6: Expected Impact & Applications */}
        <section id="impact" className="mb-4">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2.5">
            <h2 className="text-[14.5px] font-bold text-[#1E3A8A]">
              6. Expected Impact and Applications
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              Civic Value &amp; Deployment
            </span>
          </div>

          <h3 className="text-[12px] font-bold text-slate-900 mb-2">
            6.1 Expected Engineering &amp; Social Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-3.5">
            {impacts.map((item) => (
              <div
                key={item.index}
                className="border border-blue-200 rounded-md p-2.5 bg-[#F8FBFF]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono tabular-nums text-[10.5px] font-bold text-white bg-[#1E3A8A] px-1.5 py-0.5 rounded-xs">
                    {item.index}
                  </span>
                  <h4 className="text-[11.5px] font-bold text-[#1E3A8A]">
                    {item.title}
                  </h4>
                </div>
                <p className="text-[11px] leading-[1.42] text-slate-700">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-[12px] font-bold text-slate-900 mb-2">
            6.2 Key Real-World Applications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-2 border border-blue-200 rounded-md p-3 bg-white">
            {applications.map((app) => (
              <div key={app.area} className="flex items-start gap-2">
                <span className="text-blue-700 font-bold text-[12px] leading-tight mt-0.5">
                  ▸
                </span>
                <div>
                  <div className="text-[11.5px] font-bold text-[#1E3A8A]">
                    {app.area}
                  </div>
                  <p className="text-[10.8px] leading-[1.4] text-slate-600">
                    {app.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Prototype Feasibility & Estimated Cost */}
        <section id="feasibility" className="mb-4">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14.5px] font-bold text-[#1E3A8A]">
              7. Prototype Feasibility &amp; Estimated Node Cost
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              First-Year Lab Build
            </span>
          </div>

          <p className="text-[11px] leading-[1.45] text-slate-700 mb-2">
            All hardware modules are widely available, student-friendly, and
            programmable via the Arduino IDE or MicroPython. A complete single-drain
            prototype can be built for approximately{' '}
            <strong className="font-mono tabular-nums text-[#1E3A8A]">₹1,700</strong>.
          </p>

          <div className="border border-blue-200 rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse text-[10.5px]">
              <thead>
                <tr className="bg-[#1E3A8A] text-white">
                  <th className="py-1.5 px-2.5 font-semibold">Component</th>
                  <th className="py-1.5 px-2.5 font-semibold">Role in DrainGuard</th>
                  <th className="py-1.5 px-2.5 font-semibold text-center w-14">Qty</th>
                  <th className="py-1.5 px-2.5 font-semibold text-right w-20">Est. Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100">
                {bomItems.map((row, idx) => (
                  <tr
                    key={row.part}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFF]'}
                  >
                    <td className="py-1.5 px-2.5 font-semibold text-slate-900">
                      {row.part}
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-600">{row.role}</td>
                    <td className="py-1.5 px-2.5 text-center font-mono tabular-nums text-slate-700">
                      {row.qty}
                    </td>
                    <td className="py-1.5 px-2.5 text-right font-mono tabular-nums font-semibold text-[#1E3A8A]">
                      {row.cost}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#EFF6FF] border-t border-blue-300">
                  <td colSpan={3} className="py-1.5 px-2.5 font-bold text-[#1E3A8A]">
                    Total Estimated Cost per Monitoring Node
                  </td>
                  <td className="py-1.5 px-2.5 text-right font-mono tabular-nums font-bold text-[#1E3A8A]">
                    ₹1,700
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 8: Conclusion */}
        <section id="conclusion">
          <div className="flex items-baseline justify-between border-b border-blue-100 pb-1 mb-2">
            <h2 className="text-[14.5px] font-bold text-[#1E3A8A]">
              8. Conclusion
            </h2>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              Summary &amp; Way Forward
            </span>
          </div>

          <div className="border border-blue-200 rounded-md bg-[#F8FBFF] p-3 mb-3.5">
            <p className="text-[11.5px] leading-[1.52] text-slate-800 mb-2">
              <strong className="text-[#1E3A8A]">WT02 – DrainGuard</strong> presents
              a practical, affordable, and scalable engineering solution to urban
              flooding caused by hidden drain blockages. Instead of waiting for
              streets to overflow, the system pairs{' '}
              <strong className="text-slate-900">
                Ultrasonic, Water Flow, and Rainfall sensors
              </strong>{' '}
              with an <strong className="text-slate-900">ESP32 Wi-Fi node</strong>{' '}
              and an <strong className="text-slate-900">AI/ML prediction model</strong>{' '}
              to detect clogs early and alert authorities in real time.
            </p>
            <ul className="space-y-1 text-[11px] leading-[1.42] text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">•</span>
                <span>
                  <strong className="text-slate-900">Technical Viability:</strong>{' '}
                  Uses low-cost, modular components ideal for rapid first-year
                  prototyping and field testing.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">•</span>
                <span>
                  <strong className="text-slate-900">Future Scope:</strong> Can be
                  expanded with solar battery charging, LoRaWAN long-range links,
                  and automated municipal maintenance ticketing.
                </span>
              </li>
            </ul>
          </div>

          {/* Submission Sign-Off Block */}
          <div className="border border-blue-200 rounded-md p-3 bg-white grid grid-cols-1 md:grid-cols-2 gap-4 text-[10.8px]">
            <div>
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-blue-700 mb-1">
                Project Submission Details
              </div>
              <p className="font-semibold text-slate-900">{meta.teamOrStudent}</p>
              <p className="text-slate-600">
                Batch / ID: <span className="font-mono tabular-nums">{meta.rollOrGroup}</span>
              </p>
              <p className="text-slate-600">{meta.department}</p>
              <p className="text-slate-600">{meta.institution}</p>
            </div>
            <div className="md:text-right flex flex-col justify-between">
              <div>
                <div className="text-[9.5px] font-mono uppercase tracking-wider text-blue-700 mb-1">
                  Faculty Review &amp; Approval
                </div>
                <p className="font-semibold text-slate-900">Guide: {meta.guideName}</p>
                <p className="text-slate-600">
                  Date: <span className="tabular-nums">{meta.submissionDate}</span>
                </p>
              </div>
              <div className="mt-4 pt-1 border-t border-dashed border-slate-300 text-[9.5px] text-slate-500 inline-block md:ml-auto md:w-48 text-center">
                Faculty / Guide Signature
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Page 3 Footer */}
      <footer className="pt-2.5 mt-3 border-t border-blue-200 flex items-center justify-between text-[10px] text-slate-500">
        <span>WT02 – DrainGuard · Detect Early. Predict Smart. Prevent Urban Flooding.</span>
        <span className="font-mono tabular-nums font-medium text-blue-900">
          Page 3 of 3
        </span>
      </footer>
    </section>
  );
}
