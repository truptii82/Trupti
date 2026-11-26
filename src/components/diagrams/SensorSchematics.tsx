export function UltrasonicSchematic() {
  return (
    <svg viewBox="0 0 180 84" className="w-full h-20" role="img" aria-label="Ultrasonic sensor inside drain cover measuring water level">
      {/* Manhole Cover */}
      <rect x="20" y="6" width="140" height="8" rx="2" fill="#1E3A8A" />
      {/* Sensor Module */}
      <rect x="74" y="14" width="32" height="12" rx="2" fill="#2563EB" />
      <circle cx="83" cy="26" r="3" fill="#93C5FD" />
      <circle cx="97" cy="26" r="3" fill="#93C5FD" />
      {/* Sound Waves */}
      <path d="M 78 34 Q 90 40 102 34" fill="none" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="3 2" />
      <path d="M 72 43 Q 90 51 108 43" fill="none" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="3 2" />
      <path d="M 66 52 Q 90 61 114 52" fill="none" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Distance arrow */}
      <line x1="134" y1="26" x2="134" y2="62" stroke="#1E3A8A" strokeWidth="1.2" />
      <line x1="130" y1="26" x2="138" y2="26" stroke="#1E3A8A" strokeWidth="1.2" />
      <line x1="130" y1="62" x2="138" y2="62" stroke="#1E3A8A" strokeWidth="1.2" />
      <text x="142" y="47" fontSize="9" fontWeight="600" fill="#1E3A8A" fontFamily="IBM Plex Mono, monospace">
        d (cm)
      </text>
      {/* Water Level */}
      <path d="M 20 62 Q 40 58 60 62 T 100 62 T 140 62 T 160 62 L 160 78 L 20 78 Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.2" />
      <text x="56" y="73" fontSize="8.5" fontWeight="600" fill="#1E40AF">
        Water Surface
      </text>
    </svg>
  );
}

export function WaterFlowSchematic() {
  return (
    <svg viewBox="0 0 180 84" className="w-full h-20" role="img" aria-label="Water flow sensor mounted inside drain pipe measuring flow rate">
      {/* Pipe Walls */}
      <rect x="14" y="22" width="152" height="6" fill="#1E3A8A" rx="1" />
      <rect x="14" y="58" width="152" height="6" fill="#1E3A8A" rx="1" />
      {/* Water channel */}
      <rect x="14" y="28" width="152" height="30" fill="#EFF6FF" />
      {/* Flow lines */}
      <line x1="24" y1="36" x2="54" y2="36" stroke="#3B82F6" strokeWidth="1.5" />
      <polygon points="54,33 60,36 54,39" fill="#3B82F6" />
      <line x1="24" y1="49" x2="54" y2="49" stroke="#3B82F6" strokeWidth="1.5" />
      <polygon points="54,46 60,49 54,52" fill="#3B82F6" />

      <line x1="118" y1="36" x2="148" y2="36" stroke="#3B82F6" strokeWidth="1.5" />
      <polygon points="148,33 154,36 148,39" fill="#3B82F6" />
      <line x1="118" y1="49" x2="148" y2="49" stroke="#3B82F6" strokeWidth="1.5" />
      <polygon points="148,46 154,49 148,52" fill="#3B82F6" />

      {/* Hall-Effect Rotor Housing */}
      <rect x="74" y="12" width="32" height="10" rx="2" fill="#2563EB" />
      <circle cx="90" cy="43" r="11" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.6" />
      <line x1="90" y1="34" x2="90" y2="52" stroke="#2563EB" strokeWidth="1.6" />
      <line x1="81" y1="43" x2="99" y2="43" stroke="#2563EB" strokeWidth="1.6" />
      <circle cx="90" cy="43" r="3" fill="#1E3A8A" />
      <text x="90" y="77" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#1E3A8A" fontFamily="IBM Plex Mono, monospace">
        Q = L/min (Hall Pulses)
      </text>
    </svg>
  );
}

export function RainfallSchematic() {
  return (
    <svg viewBox="0 0 180 84" className="w-full h-20" role="img" aria-label="Rainfall sensor capturing precipitation rate">
      {/* Raindrops */}
      <line x1="58" y1="10" x2="54" y2="20" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="82" y1="8" x2="78" y2="18" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="104" y1="11" x2="100" y2="21" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="126" y1="8" x2="122" y2="18" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />

      {/* Collection Funnel */}
      <polygon points="52,26 128,26 102,44 78,44" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
      {/* Tipping Bucket */}
      <rect x="64" y="44" width="52" height="22" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.4" />
      <polygon points="74,59 106,53 106,61 74,61" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.2" />
      <circle cx="90" cy="60" r="2.2" fill="#1E3A8A" />
      <text x="90" y="78" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#1E3A8A" fontFamily="IBM Plex Mono, monospace">
        Intensity (mm/hr)
      </text>
    </svg>
  );
}
