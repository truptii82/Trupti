export function MindMapDiagram() {
  return (
    <div className="border border-blue-200 rounded-lg bg-[#F8FBFF] p-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-blue-900">
          Fig 2.2 · Project Mind Map (WT02 – DrainGuard)
        </span>
        <span className="text-[10px] font-mono text-blue-700">
          6 Core Knowledge Pillars
        </span>
      </div>
      <svg
        viewBox="0 0 680 284"
        className="w-full h-auto"
        role="img"
        aria-label="Mind map of WT02 DrainGuard covering Problem, Sensors, IoT Hardware, AI Model, Alerts Dashboard, and Urban Impact"
      >
        {/* Subtle background radial rings */}
        <circle cx="340" cy="142" r="76" fill="none" stroke="#E0EAFA" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="340" cy="142" r="136" fill="none" stroke="#EDF3FC" strokeWidth="1" />

        {/* Connectors: Left Branches */}
        {/* 1. Problem (Top-Left) */}
        <path d="M 272 130 C 232 130, 224 44, 188 44" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        {/* 2. Sensors (Mid-Left) */}
        <path d="M 264 142 L 188 142" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        {/* 3. IoT Hardware (Bottom-Left) */}
        <path d="M 272 154 C 232 154, 224 240, 188 240" fill="none" stroke="#2563EB" strokeWidth="1.8" />

        {/* Connectors: Right Branches */}
        {/* 4. AI & ML Engine (Top-Right) */}
        <path d="M 408 130 C 448 130, 456 44, 492 44" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        {/* 5. Dashboard & Alerts (Mid-Right) */}
        <path d="M 416 142 L 492 142" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        {/* 6. Impact & Scope (Bottom-Right) */}
        <path d="M 408 154 C 448 154, 456 240, 492 240" fill="none" stroke="#2563EB" strokeWidth="1.8" />

        {/* Central Hub */}
        <rect x="264" y="110" width="152" height="64" rx="10" fill="#1E3A8A" stroke="#1E40AF" strokeWidth="2" />
        <text
          x="340"
          y="134"
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          WT02 · DRAINGUARD
        </text>
        <text x="340" y="150" textAnchor="middle" fontSize="8.8" fill="#BFDBFE">
          AI + IoT Flood Prediction
        </text>
        <text x="340" y="163" textAnchor="middle" fontSize="8.2" fill="#93C5FD" fontFamily="IBM Plex Mono, monospace">
          Detect · Predict · Prevent
        </text>

        {/* Branch 1: Problem (Top Left) */}
        <rect x="12" y="12" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="12" y="12" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="12" y="24" width="176" height="8" fill="#DBEAFE" />
        <text x="22" y="25.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          1. PROBLEM
        </text>
        <text x="22" y="45" fontSize="8.8" fill="#334155">• Plastic &amp; silt block drains</text>
        <text x="22" y="59" fontSize="8.8" fill="#334155">• Hidden clogs go unnoticed</text>
        <text x="22" y="73" fontSize="8.8" fill="#334155">• Reactive post-flood cleanup</text>

        {/* Branch 2: Sensors (Mid Left) */}
        <rect x="12" y="106" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="12" y="106" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="12" y="118" width="176" height="8" fill="#DBEAFE" />
        <text x="22" y="119.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          2. SENSORS
        </text>
        <text x="22" y="139" fontSize="8.8" fill="#334155">• Ultrasonic: Water level (cm)</text>
        <text x="22" y="153" fontSize="8.8" fill="#334155">• Water Flow: Speed (L/min)</text>
        <text x="22" y="167" fontSize="8.8" fill="#334155">• Rainfall: Intensity (mm/hr)</text>

        {/* Branch 3: Hardware & IoT (Bottom Left) */}
        <rect x="12" y="200" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="12" y="200" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="12" y="212" width="176" height="8" fill="#DBEAFE" />
        <text x="22" y="213.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          3. HARDWARE &amp; IoT
        </text>
        <text x="22" y="233" fontSize="8.8" fill="#334155">• ESP32 edge microcontroller</text>
        <text x="22" y="247" fontSize="8.8" fill="#334155">• Built-in Wi-Fi telemetry</text>
        <text x="22" y="261" fontSize="8.8" fill="#334155">• Waterproof IP67 enclosure</text>

        {/* Branch 4: AI / ML Engine (Top Right) */}
        <rect x="492" y="12" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="492" y="12" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="492" y="24" width="176" height="8" fill="#DBEAFE" />
        <text x="502" y="25.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          4. AI &amp; ML MODEL
        </text>
        <text x="502" y="45" fontSize="8.8" fill="#334155">• Multi-sensor data fusion</text>
        <text x="502" y="59" fontSize="8.8" fill="#334155">• Blockage vs. rain classifier</text>
        <text x="502" y="73" fontSize="8.8" fill="#334155">• Early flood-risk prediction</text>

        {/* Branch 5: Dashboard & Alerts (Mid Right) */}
        <rect x="492" y="106" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="492" y="106" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="492" y="118" width="176" height="8" fill="#DBEAFE" />
        <text x="502" y="119.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          5. DASHBOARD &amp; ALERTS
        </text>
        <text x="502" y="139" fontSize="8.8" fill="#334155">• Live city drain risk map</text>
        <text x="502" y="153" fontSize="8.8" fill="#334155">• SMS / App alert dispatch</text>
        <text x="502" y="167" fontSize="8.8" fill="#334155">• Exact GPS manhole pin</text>

        {/* Branch 6: Impact & Applications (Bottom Right) */}
        <rect x="492" y="200" width="176" height="72" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
        <rect x="492" y="200" width="176" height="20" rx="6" fill="#DBEAFE" />
        <rect x="492" y="212" width="176" height="8" fill="#DBEAFE" />
        <text x="502" y="213.5" fontSize="9.5" fontWeight="700" fill="#1E3A8A">
          6. IMPACT &amp; SCOPE
        </text>
        <text x="502" y="233" fontSize="8.8" fill="#334155">• Proactive drain cleaning</text>
        <text x="502" y="247" fontSize="8.8" fill="#334155">• Safer roads &amp; underpasses</text>
        <text x="502" y="261" fontSize="8.8" fill="#334155">• Scalable smart-city node</text>
      </svg>
    </div>
  );
}
