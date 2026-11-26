export function SystemArchitectureDiagram() {
  const nodes = [
    {
      x: 10,
      title: '1. Sensors',
      sub1: 'Ultrasonic (Level)',
      sub2: 'Flow + Rainfall',
      fill: '#EFF6FF',
      stroke: '#2563EB',
      text: '#1E3A8A',
      subText: '#1D4ED8',
      linkLabel: 'GPIO / ADC',
    },
    {
      x: 122,
      title: '2. ESP32',
      sub1: 'Edge Controller',
      sub2: 'Read & Filter',
      fill: '#EFF6FF',
      stroke: '#2563EB',
      text: '#1E3A8A',
      subText: '#1D4ED8',
      linkLabel: '2.4 GHz',
    },
    {
      x: 234,
      title: '3. Wi-Fi',
      sub1: 'MQTT / HTTPS',
      sub2: 'JSON Telemetry',
      fill: '#DBEAFE',
      stroke: '#1D4ED8',
      text: '#1E3A8A',
      subText: '#1E40AF',
      linkLabel: 'Cloud API',
    },
    {
      x: 346,
      title: '4. AI / ML Model',
      sub1: 'Classifier Engine',
      sub2: 'Clog vs Rain',
      fill: '#1E3A8A',
      stroke: '#1E3A8A',
      text: '#FFFFFF',
      subText: '#DBEAFE',
      linkLabel: 'Inference',
    },
    {
      x: 458,
      title: '5. Flood Risk',
      sub1: 'Low / Med / High',
      sub2: 'Lead-Time Score',
      fill: '#2563EB',
      stroke: '#1D4ED8',
      text: '#FFFFFF',
      subText: '#EFF6FF',
      linkLabel: 'Trigger',
    },
    {
      x: 570,
      title: '6. Dashboard',
      sub1: 'Live Map & SMS',
      sub2: 'Municipal Alerts',
      fill: '#0F172A',
      stroke: '#0F172A',
      text: '#FFFFFF',
      subText: '#93C5FD',
      linkLabel: '',
    },
  ];

  return (
    <div className="border border-blue-200 rounded-lg bg-[#F8FBFF] p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-blue-900">
          Fig 2.1 · End-to-End System Architecture Pipeline
        </span>
        <span className="text-[10px] font-mono text-blue-700">
          Sampling Cycle: 30s
        </span>
      </div>
      <svg
        viewBox="0 0 676 108"
        className="w-full h-auto"
        role="img"
        aria-label="System Architecture pipeline from Sensors to ESP32, Wi-Fi, AI ML Model, Flood Risk Prediction, and Dashboard and Alerts"
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {nodes.map((node, idx) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y={18}
              width={96}
              height={66}
              rx={6}
              fill={node.fill}
              stroke={node.stroke}
              strokeWidth="1.4"
            />
            <text
              x={node.x + 48}
              y={37}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={node.text}
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x + 48}
              y={53}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="600"
              fill={node.subText}
            >
              {node.sub1}
            </text>
            <text
              x={node.x + 48}
              y={67}
              textAnchor="middle"
              fontSize="8.5"
              fill={node.subText}
            >
              {node.sub2}
            </text>

            {idx < nodes.length - 1 && (
              <g>
                <line
                  x1={node.x + 97}
                  y1={51}
                  x2={node.x + 111}
                  y2={51}
                  stroke="#1D4ED8"
                  strokeWidth="1.6"
                  markerEnd="url(#arch-arrow)"
                />
                <text
                  x={node.x + 109}
                  y={96}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#1E40AF"
                >
                  {node.linkLabel}
                </text>
              </g>
            )}
          </g>
        ))}

        {/* Feedback / Calibration line under ML & Risk */}
        <path
          d="M 506 84 L 506 101 L 394 101 L 394 87"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.1"
          strokeDasharray="3 2"
        />
      </svg>
    </div>
  );
}
