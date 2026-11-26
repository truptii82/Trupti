export function ReactiveVsPredictiveDiagram() {
  return (
    <div className="border border-blue-200 rounded-lg bg-[#F8FBFF] p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-blue-900">
          Fig 1.1 · Reactive Response vs. DrainGuard Prediction
        </span>
        <span className="text-[10px] font-mono text-blue-700">
          Comparison Flow
        </span>
      </div>
      <svg
        viewBox="0 0 640 165"
        className="w-full h-auto"
        role="img"
        aria-label="Comparison between conventional reactive drainage response and DrainGuard predictive AI and IoT monitoring"
      >
        <defs>
          <marker
            id="arrow-slate"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
          <marker
            id="arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Row 1: Conventional Approach */}
        <text
          x="10"
          y="22"
          fontSize="10"
          fontWeight="700"
          fill="#475569"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          CONVENTIONAL (REACTIVE)
        </text>

        <rect x="10" y="30" width="136" height="40" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="78" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">
          Drain Gets Blocked
        </text>
        <text x="78" y="61" textAnchor="middle" fontSize="9" fill="#64748B">
          Plastic, silt &amp; leaves
        </text>

        <line x1="148" y1="50" x2="174" y2="50" stroke="#64748B" strokeWidth="1.4" markerEnd="url(#arrow-slate)" />

        <rect x="178" y="30" width="136" height="40" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="246" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">
          No Early Visibility
        </text>
        <text x="246" y="61" textAnchor="middle" fontSize="9" fill="#64748B">
          Hidden underground buildup
        </text>

        <line x1="316" y1="50" x2="342" y2="50" stroke="#64748B" strokeWidth="1.4" markerEnd="url(#arrow-slate)" />

        <rect x="346" y="30" width="136" height="40" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="414" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">
          Road Overflow
        </text>
        <text x="414" y="61" textAnchor="middle" fontSize="9" fill="#64748B">
          Urban flooding begins
        </text>

        <line x1="484" y1="50" x2="510" y2="50" stroke="#64748B" strokeWidth="1.4" markerEnd="url(#arrow-slate)" />

        <rect x="514" y="30" width="116" height="40" rx="5" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.2" />
        <text x="572" y="47" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
          Late Action
        </text>
        <text x="572" y="61" textAnchor="middle" fontSize="9" fill="#475569">
          Traffic &amp; damage
        </text>

        {/* Divider */}
        <line x1="10" y1="84" x2="630" y2="84" stroke="#DBEAFE" strokeWidth="1" strokeDasharray="4 4" />

        {/* Row 2: DrainGuard Approach */}
        <text
          x="10"
          y="102"
          fontSize="10"
          fontWeight="700"
          fill="#1E3A8A"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          DRAINGUARD (PREDICTIVE AI + IoT)
        </text>

        <rect x="10" y="110" width="136" height="42" rx="5" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
        <text x="78" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
          24/7 IoT Sensing
        </text>
        <text x="78" y="142" textAnchor="middle" fontSize="9" fill="#1D4ED8">
          Level, flow &amp; rainfall
        </text>

        <line x1="148" y1="131" x2="174" y2="131" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        <rect x="178" y="110" width="136" height="42" rx="5" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
        <text x="246" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
          AI Pattern Check
        </text>
        <text x="246" y="142" textAnchor="middle" fontSize="9" fill="#1D4ED8">
          Detects slow flow early
        </text>

        <line x1="316" y1="131" x2="342" y2="131" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        <rect x="346" y="110" width="136" height="42" rx="5" fill="#1E3A8A" stroke="#1E3A8A" strokeWidth="1.4" />
        <text x="414" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          Pre-Flood Alert
        </text>
        <text x="414" y="142" textAnchor="middle" fontSize="9" fill="#DBEAFE">
          Exact manhole GPS pin
        </text>

        <line x1="484" y1="131" x2="510" y2="131" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        <rect x="514" y="110" width="116" height="42" rx="5" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.4" />
        <text x="572" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          Cleared in Time
        </text>
        <text x="572" y="142" textAnchor="middle" fontSize="9" fill="#EFF6FF">
          Flood prevented
        </text>
      </svg>
    </div>
  );
}
