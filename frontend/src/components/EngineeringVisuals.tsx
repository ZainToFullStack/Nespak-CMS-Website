import React from 'react';

/**
 * Custom engineering SVG illustrations for NESPAK sub-page galleries.
 * All use the NESPAK brand palette: #dc2626 (brand red), #831719 (dark red),
 * slate-900/950 backgrounds, and white/slate strokes.
 */

interface VisualProps {
  className?: string;
}

/* ─────────────────────────────────────────────────────────
   GIS MAP — layered contours, data grid, marker pins
   ───────────────────────────────────────────────────────── */
export const GISMapVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background */}
    <rect width="400" height="300" fill="#0f172a" />

    {/* Data grid */}
    <g stroke="#1e293b" strokeWidth="0.5">
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 15} x2="400" y2={i * 15} />
      ))}
      {Array.from({ length: 27 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 15} y1="0" x2={i * 15} y2="300" />
      ))}
    </g>

    {/* Contour bands */}
    <path
      d="M 60 240 Q 120 200 180 220 T 320 180 L 320 260 L 60 260 Z"
      fill="rgba(220, 38, 38, 0.08)"
      stroke="#dc2626"
      strokeWidth="1"
    />
    <path
      d="M 40 200 Q 130 160 200 180 T 360 140 L 360 260 L 40 260 Z"
      fill="rgba(220, 38, 38, 0.05)"
      stroke="#831719"
      strokeWidth="0.8"
    />
    <path
      d="M 20 160 Q 140 110 220 140 T 380 100 L 380 260 L 20 260 Z"
      fill="rgba(131, 23, 25, 0.04)"
      stroke="#831719"
      strokeWidth="0.6"
    />

    {/* River / hydrology line */}
    <path
      d="M 0 220 Q 80 210 140 230 T 260 210 T 400 230"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="1.5"
      opacity="0.6"
    />

    {/* GPS marker pins */}
    <g>
      <circle cx="120" cy="180" r="4" fill="#dc2626" />
      <circle cx="120" cy="180" r="8" fill="none" stroke="#dc2626" strokeWidth="0.8" opacity="0.5" />
      <line x1="120" y1="180" x2="120" y2="140" stroke="#dc2626" strokeWidth="0.8" />
      <text x="125" y="145" fill="#e2e8f0" fontSize="7" fontFamily="monospace">P-01</text>

      <circle cx="240" cy="140" r="4" fill="#dc2626" />
      <circle cx="240" cy="140" r="8" fill="none" stroke="#dc2626" strokeWidth="0.8" opacity="0.5" />
      <line x1="240" y1="140" x2="240" y2="100" stroke="#dc2626" strokeWidth="0.8" />
      <text x="245" y="105" fill="#e2e8f0" fontSize="7" fontFamily="monospace">BM-12</text>

      <circle cx="320" cy="200" r="4" fill="#dc2626" />
      <line x1="320" y1="200" x2="320" y2="170" stroke="#dc2626" strokeWidth="0.8" />
      <text x="325" y="175" fill="#e2e8f0" fontSize="7" fontFamily="monospace">K-08</text>
    </g>

    {/* Legend box */}
    <g transform="translate(15, 15)">
      <rect width="90" height="52" fill="rgba(2, 6, 23, 0.85)" stroke="#334155" strokeWidth="0.5" />
      <text x="6" y="12" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">LEGEND</text>
      <circle cx="10" cy="22" r="2" fill="#dc2626" />
      <text x="18" y="24" fill="#cbd5e1" fontSize="6" fontFamily="monospace">Control Point</text>
      <circle cx="10" cy="34" r="2" fill="#38bdf8" />
      <text x="18" y="36" fill="#cbd5e1" fontSize="6" fontFamily="monospace">Water Body</text>
      <rect x="8" y="43" width="4" height="4" fill="#831719" opacity="0.6" />
      <text x="18" y="47" fill="#cbd5e1" fontSize="6" fontFamily="monospace">Contour Band</text>
    </g>

    {/* Coordinate readout */}
    <text x="395" y="295" fill="#475569" fontSize="6" fontFamily="monospace" textAnchor="end">
      UTM 42N · WGS84
    </text>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   CAD BLUEPRINT — wireframe structural plan
   ───────────────────────────────────────────────────────── */
export const CADBlueprintVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background */}
    <rect width="400" height="300" fill="#0f172a" />

    {/* Blueprint grid */}
    <defs>
      <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.4" />
      </pattern>
    </defs>
    <rect width="400" height="300" fill="url(#cad-grid)" />

    {/* Main building outline (top view) */}
    <g stroke="#dc2626" strokeWidth="1.2" fill="none">
      <rect x="80" y="80" width="240" height="140" />
      <rect x="100" y="100" width="200" height="100" />
    </g>

    {/* Interior structural columns */}
    <g stroke="#831719" strokeWidth="0.7">
      {[140, 180, 220, 260, 300].map((x) => (
        <line key={`col${x}`} x1={x} y1="100" x2={x} y2="200" />
      ))}
      {[130, 160, 190].map((y) => (
        <line key={`row${y}`} x1="100" y1={y} x2="300" y2={y} />
      ))}
    </g>

    {/* Dimension lines */}
    <g stroke="#38bdf8" strokeWidth="0.5">
      <line x1="80" y1="65" x2="320" y2="65" />
      <line x1="80" y1="60" x2="80" y2="70" />
      <line x1="320" y1="60" x2="320" y2="70" />
      <text x="200" y="60" fill="#38bdf8" fontSize="7" fontFamily="monospace" textAnchor="middle">24.00 m</text>

      <line x1="340" y1="80" x2="340" y2="220" />
      <line x1="335" y1="80" x2="345" y2="80" />
      <line x1="335" y1="220" x2="345" y2="220" />
      <text x="350" y="153" fill="#38bdf8" fontSize="7" fontFamily="monospace" textAnchor="middle">14.00 m</text>
    </g>

    {/* Callout bubble */}
    <g transform="translate(230, 220)">
      <line x1="0" y1="0" x2="-30" y2="20" stroke="#dc2626" strokeWidth="0.7" />
      <circle cx="0" cy="0" r="3" fill="#dc2626" />
      <rect x="-110" y="20" width="90" height="32" fill="rgba(2, 6, 23, 0.9)" stroke="#831719" strokeWidth="0.5" />
      <text x="-105" y="32" fill="#dc2626" fontSize="6" fontFamily="monospace" fontWeight="bold">SLAB-01</text>
      <text x="-105" y="43" fill="#cbd5e1" fontSize="6" fontFamily="monospace">RCC 200mm · M30</text>
    </g>

    {/* Title block */}
    <g transform="translate(15, 260)">
      <rect width="200" height="30" fill="rgba(2, 6, 23, 0.9)" stroke="#334155" strokeWidth="0.5" />
      <text x="6" y="13" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">STRUCTURAL PLAN — LEVEL 01</text>
      <text x="6" y="24" fill="#64748b" fontSize="6" fontFamily="monospace">SCALE 1:200 · REV C · 2026</text>
    </g>

    {/* Crosshair cursor */}
    <g stroke="#dc2626" strokeWidth="0.5" opacity="0.6">
      <line x1="180" y1="150" x2="200" y2="150" />
      <line x1="190" y1="140" x2="190" y2="160" />
      <circle cx="190" cy="150" r="3" fill="none" />
    </g>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   TOPOGRAPHIC — contour bands and elevation lines
   ───────────────────────────────────────────────────────── */
export const TopographicVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="400" height="300" fill="#0f172a" />

    {/* Faint grid */}
    <g stroke="#1e293b" strokeWidth="0.4" opacity="0.6">
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" />
      ))}
    </g>

    {/* Concentric contour loops */}
    <g fill="none" strokeWidth="0.9">
      <path d="M 60 160 C 80 100, 180 80, 220 130 C 260 180, 200 240, 140 230 C 80 220, 40 200, 60 160 Z" stroke="#831719" />
      <path d="M 80 160 C 95 115, 175 100, 205 140 C 235 180, 185 220, 140 215 C 95 210, 65 190, 80 160 Z" stroke="#831719" />
      <path d="M 100 160 C 110 130, 170 120, 190 148 C 210 176, 175 200, 145 198 C 115 196, 90 185, 100 160 Z" stroke="#dc2626" />
      <path d="M 120 160 C 128 142, 165 138, 175 155 C 185 172, 165 185, 148 184 C 130 183, 112 178, 120 160 Z" stroke="#dc2626" />
    </g>

    {/* Elevation labels */}
    <g fill="#e2e8f0" fontSize="6" fontFamily="monospace">
      <text x="55" y="155" fill="#831719">200</text>
      <text x="75" y="148" fill="#831719">220</text>
      <text x="100" y="140" fill="#dc2626">240</text>
      <text x="128" y="132" fill="#dc2626">260</text>
      <text x="155" y="128" fill="#dc2626">280</text>
    </g>

    {/* Secondary hill */}
    <g fill="none" strokeWidth="0.8">
      <path d="M 260 220 C 280 180, 340 170, 370 200 C 395 230, 360 270, 320 265 C 280 260, 245 245, 260 220 Z" stroke="#831719" />
      <path d="M 280 220 C 295 195, 340 190, 355 210 C 370 230, 345 255, 320 252 C 290 248, 270 240, 280 220 Z" stroke="#dc2626" />
    </g>
    <text x="305" y="220" fill="#dc2626" fontSize="6" fontFamily="monospace">180</text>

    {/* Triangulation points */}
    <g fill="#dc2626">
      <circle cx="150" cy="135" r="2" />
      <circle cx="205" cy="150" r="2" />
      <circle cx="170" cy="195" r="2" />
      <circle cx="320" cy="215" r="2" />
    </g>
    <g stroke="#dc2626" strokeWidth="0.5" opacity="0.5">
      <line x1="150" y1="135" x2="205" y2="150" />
      <line x1="205" y1="150" x2="170" y2="195" />
      <line x1="170" y1="195" x2="150" y2="135" />
    </g>

    {/* Legend */}
    <g transform="translate(15, 15)">
      <rect width="100" height="42" fill="rgba(2, 6, 23, 0.9)" stroke="#334155" strokeWidth="0.5" />
      <text x="6" y="12" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">TOPOGRAPHY</text>
      <line x1="6" y1="22" x2="18" y2="22" stroke="#dc2626" strokeWidth="1" />
      <text x="22" y="24" fill="#cbd5e1" fontSize="6" fontFamily="monospace">Major contour</text>
      <line x1="6" y1="33" x2="18" y2="33" stroke="#831719" strokeWidth="0.8" />
      <text x="22" y="35" fill="#cbd5e1" fontSize="6" fontFamily="monospace">Minor contour</text>
    </g>

    {/* Scale bar */}
    <g transform="translate(280, 280)">
      <line x1="0" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="0.8" />
      <line x1="0" y1="-3" x2="0" y2="3" stroke="#94a3b8" strokeWidth="0.8" />
      <line x1="50" y1="-3" x2="50" y2="3" stroke="#94a3b8" strokeWidth="0.8" />
      <line x1="100" y1="-3" x2="100" y2="3" stroke="#94a3b8" strokeWidth="0.8" />
      <text x="50" y="12" fill="#94a3b8" fontSize="6" fontFamily="monospace" textAnchor="middle">500 m</text>
    </g>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   DRONE AERIAL — aerial view with flight path
   ───────────────────────────────────────────────────────── */
export const DroneAerialVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="400" height="300" fill="#0f172a" />

    {/* Ground grid perspective */}
    <g stroke="#1e293b" strokeWidth="0.5" opacity="0.7">
      {/* Converging horizontal lines */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1={-100 + i * 60}
          y1={300}
          x2={150 + i * 20}
          y2={80}
        />
      ))}
      {/* Parallel bands */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={`p${i}`}
          x1="0"
          y1={100 + i * 25}
          x2="400"
          y2={100 + i * 25}
        />
      ))}
    </g>

    {/* Flight path */}
    <path
      d="M 40 60 Q 120 40 200 80 T 360 100"
      fill="none"
      stroke="#dc2626"
      strokeWidth="1.2"
      strokeDasharray="4 3"
    />

    {/* Waypoint markers along flight path */}
    <g fill="#dc2626">
      <circle cx="40" cy="60" r="3" />
      <circle cx="200" cy="80" r="3" />
      <circle cx="360" cy="100" r="3" />
    </g>

    {/* Drone silhouette (top-down) */}
    <g transform="translate(200, 80)">
      <rect x="-8" y="-5" width="16" height="10" rx="2" fill="#dc2626" />
      <line x1="-12" y1="-8" x2="-8" y2="-5" stroke="#831719" strokeWidth="1" />
      <line x1="8" y1="-5" x2="12" y2="-8" stroke="#831719" strokeWidth="1" />
      <line x1="-12" y1="8" x2="-8" y2="5" stroke="#831719" strokeWidth="1" />
      <line x1="8" y1="5" x2="12" y2="8" stroke="#831719" strokeWidth="1" />
      {/* Rotor blur circles */}
      <circle cx="-12" cy="-8" r="3" fill="none" stroke="#dc2626" strokeWidth="0.5" opacity="0.6" />
      <circle cx="12" cy="-8" r="3" fill="none" stroke="#dc2626" strokeWidth="0.5" opacity="0.6" />
      <circle cx="-12" cy="8" r="3" fill="none" stroke="#dc2626" strokeWidth="0.5" opacity="0.6" />
      <circle cx="12" cy="8" r="3" fill="none" stroke="#dc2626" strokeWidth="0.5" opacity="0.6" />
    </g>

    {/* Field of view cone from drone */}
    <path
      d="M 195 85 L 130 220 L 270 220 Z"
      fill="rgba(220, 38, 38, 0.08)"
      stroke="#dc2626"
      strokeWidth="0.5"
      strokeDasharray="2 2"
    />

    {/* Survey area overlay */}
    <rect
      x="140"
      y="140"
      width="120"
      height="70"
      fill="rgba(220, 38, 38, 0.05)"
      stroke="#dc2626"
      strokeWidth="0.7"
      strokeDasharray="3 3"
    />
    <text x="200" y="180" fill="#dc2626" fontSize="7" fontFamily="monospace" textAnchor="middle">
      SURVEY ZONE A
    </text>

    {/* HUD overlay — top-left */}
    <g transform="translate(15, 15)">
      <rect width="120" height="52" fill="rgba(2, 6, 23, 0.9)" stroke="#831719" strokeWidth="0.5" />
      <text x="6" y="12" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">DRONE · UAS-07</text>
      <text x="6" y="23" fill="#cbd5e1" fontSize="6" fontFamily="monospace">ALT: 120 m AGL</text>
      <text x="6" y="33" fill="#cbd5e1" fontSize="6" fontFamily="monospace">SPD: 8 m/s</text>
      <text x="6" y="43" fill="#22c55e" fontSize="6" fontFamily="monospace">● RECORDING</text>
    </g>

    {/* Telemetry readout — bottom-right */}
    <text x="395" y="295" fill="#475569" fontSize="6" fontFamily="monospace" textAnchor="end">
      LAT 30.3753° N · LON 69.3451° E
    </text>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   STRUCTURAL — truss/bridge diagram with load arrows
   ───────────────────────────────────────────────────────── */
export const StructuralVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="400" height="300" fill="#0f172a" />

    {/* Faint grid */}
    <g stroke="#1e293b" strokeWidth="0.4" opacity="0.5">
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" />
      ))}
    </g>

    {/* Truss top chord */}
    <line x1="50" y1="120" x2="350" y2="120" stroke="#dc2626" strokeWidth="1.8" />
    {/* Truss bottom chord */}
    <line x1="50" y1="200" x2="350" y2="200" stroke="#dc2626" strokeWidth="1.8" />

    {/* Truss verticals */}
    <g stroke="#831719" strokeWidth="0.9">
      {[50, 110, 170, 230, 290, 350].map((x) => (
        <line key={`v${x}`} x1={x} y1="120" x2={x} y2="200" />
      ))}
    </g>

    {/* Truss diagonals */}
    <g stroke="#831719" strokeWidth="0.7">
      <line x1="50" y1="120" x2="110" y2="200" />
      <line x1="110" y1="120" x2="170" y2="200" />
      <line x1="170" y1="120" x2="230" y2="200" />
      <line x1="230" y1="120" x2="290" y2="200" />
      <line x1="290" y1="120" x2="350" y2="200" />
      <line x1="50" y1="200" x2="110" y2="120" />
      <line x1="110" y1="200" x2="170" y2="120" />
      <line x1="170" y1="200" x2="230" y2="120" />
      <line x1="230" y1="200" x2="290" y2="120" />
      <line x1="290" y1="200" x2="350" y2="120" />
    </g>

    {/* Supports */}
    <g stroke="#dc2626" strokeWidth="1.2" fill="none">
      {/* Left pin support */}
      <polygon points="50,200 40,220 60,220" fill="#dc2626" />
      <line x1="40" y1="220" x2="60" y2="220" strokeWidth="1" />
      {/* Right roller support */}
      <polygon points="350,200 340,220 360,220" fill="#dc2626" />
      <circle cx="345" cy="224" r="2" fill="#dc2626" />
      <circle cx="355" cy="224" r="2" fill="#dc2626" />
      <line x1="340" y1="228" x2="360" y2="228" strokeWidth="1" />
    </g>

    {/* Load arrows */}
    <g stroke="#ef4444" strokeWidth="1.2" fill="none">
      <line x1="110" y1="80" x2="110" y2="115" />
      <polygon points="110,118 106,110 114,110" fill="#ef4444" />
      <line x1="200" y1="80" x2="200" y2="115" />
      <polygon points="200,118 196,110 204,110" fill="#ef4444" />
      <line x1="290" y1="80" x2="290" y2="115" />
      <polygon points="290,118 286,110 294,110" fill="#ef4444" />
    </g>
    <text x="200" y="70" fill="#ef4444" fontSize="7" fontFamily="monospace" textAnchor="middle">
      DEAD + LIVE LOAD
    </text>

    {/* Reaction arrows */}
    <g stroke="#22c55e" strokeWidth="1" fill="none">
      <line x1="50" y1="245" x2="50" y2="225" />
      <polygon points="50,222 46,230 54,230" fill="#22c55e" />
      <line x1="350" y1="245" x2="350" y2="225" />
      <polygon points="350,222 346,230 354,230" fill="#22c55e" />
    </g>
    <text x="50" y="258" fill="#22c55e" fontSize="6" fontFamily="monospace" textAnchor="middle">R₁</text>
    <text x="350" y="258" fill="#22c55e" fontSize="6" fontFamily="monospace" textAnchor="middle">R₂</text>

    {/* Dimension line */}
    <g stroke="#38bdf8" strokeWidth="0.5">
      <line x1="50" y1="280" x2="350" y2="280" />
      <line x1="50" y1="275" x2="50" y2="285" />
      <line x1="350" y1="275" x2="350" y2="285" />
      <text x="200" y="290" fill="#38bdf8" fontSize="7" fontFamily="monospace" textAnchor="middle">
        L = 60.00 m · SIX-PANEL TRUSS
      </text>
    </g>

    {/* Title block */}
    <g transform="translate(15, 15)">
      <rect width="140" height="24" fill="rgba(2, 6, 23, 0.9)" stroke="#334155" strokeWidth="0.5" />
      <text x="6" y="11" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">TRUSS ANALYSIS</text>
      <text x="6" y="20" fill="#64748b" fontSize="6" fontFamily="monospace">AASHTO LRFD · SEISMIC ZONE 3</text>
    </g>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   SURVEY FIELD — total station + triangulation
   ───────────────────────────────────────────────────────── */
export const SurveyFieldVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="400" height="300" fill="#0f172a" />

    {/* Grid */}
    <g stroke="#1e293b" strokeWidth="0.4" opacity="0.5">
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" />
      ))}
    </g>

    {/* Ground line */}
    <line x1="0" y1="230" x2="400" y2="230" stroke="#475569" strokeWidth="0.8" />
    <path
      d="M 0 230 L 60 220 L 100 228 L 160 215 L 220 225 L 280 210 L 340 220 L 400 215"
      fill="none"
      stroke="#64748b"
      strokeWidth="0.7"
    />

    {/* Total station tripod on the left */}
    <g transform="translate(80, 130)">
      {/* Tripod legs */}
      <line x1="0" y1="0" x2="-25" y2="90" stroke="#dc2626" strokeWidth="1.2" />
      <line x1="0" y1="0" x2="25" y2="90" stroke="#dc2626" strokeWidth="1.2" />
      <line x1="0" y1="0" x2="0" y2="95" stroke="#831719" strokeWidth="1.2" />
      {/* Instrument body */}
      <rect x="-12" y="-14" width="24" height="16" rx="2" fill="#dc2626" />
      {/* Telescope */}
      <rect x="10" y="-10" width="20" height="6" rx="1" fill="#831719" />
      <circle cx="32" cy="-7" r="2" fill="#dc2626" />
      {/* Eyepiece */}
      <rect x="-18" y="-10" width="6" height="6" fill="#831719" />
    </g>

    {/* Prism rod on the right */}
    <g transform="translate(320, 100)">
      <line x1="0" y1="0" x2="0" y2="130" stroke="#cbd5e1" strokeWidth="0.9" />
      <rect x="-8" y="-8" width="16" height="16" fill="#dc2626" />
      <rect x="-5" y="-5" width="10" height="10" fill="#831719" />
      {/* Prism crosshair */}
      <line x1="-8" y1="0" x2="8" y2="0" stroke="#fff" strokeWidth="0.3" />
      <line x1="0" y1="-8" x2="0" y2="8" stroke="#fff" strokeWidth="0.3" />
    </g>

    {/* Sight line from station to prism */}
    <line
      x1="112"
      y1="123"
      x2="320"
      y2="100"
      stroke="#dc2626"
      strokeWidth="0.8"
      strokeDasharray="3 3"
    />
    <text x="210" y="105" fill="#dc2626" fontSize="6" fontFamily="monospace">
      LINE OF SIGHT · 87.4 m
    </text>

    {/* Triangulation points */}
    <g fill="#dc2626">
      <circle cx="80" cy="225" r="3" />
      <circle cx="220" cy="228" r="3" />
      <circle cx="320" cy="230" r="3" />
    </g>
    <g stroke="#dc2626" strokeWidth="0.5" opacity="0.5" strokeDasharray="2 2">
      <line x1="80" y1="225" x2="220" y2="228" />
      <line x1="220" y1="228" x2="320" y2="230" />
      <line x1="320" y1="230" x2="80" y2="225" />
    </g>

    {/* Angle annotation */}
    <path
      d="M 80 225 L 90 200"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="0.5"
    />
    <text x="95" y="205" fill="#38bdf8" fontSize="6" fontFamily="monospace">θ = 42.3°</text>

    {/* HUD readout top-right */}
    <g transform="translate(260, 15)">
      <rect width="125" height="42" fill="rgba(2, 6, 23, 0.9)" stroke="#334155" strokeWidth="0.5" />
      <text x="6" y="12" fill="#dc2626" fontSize="7" fontFamily="monospace" fontWeight="bold">SURVEY OPS</text>
      <text x="6" y="23" fill="#cbd5e1" fontSize="6" fontFamily="monospace">STN: P-01</text>
      <text x="6" y="33" fill="#cbd5e1" fontSize="6" fontFamily="monospace">BS: 00°00'00"</text>
    </g>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   HELPER — Icon-based selector (for optional future use)
   ───────────────────────────────────────────────────────── */
export const ENGINEERING_VISUALS = {
  gis: GISMapVisual,
  cad: CADBlueprintVisual,
  topo: TopographicVisual,
  drone: DroneAerialVisual,
  structural: StructuralVisual,
  survey: SurveyFieldVisual,
};

export type EngineeringVisualKey = keyof typeof ENGINEERING_VISUALS;