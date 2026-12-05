import { useState } from 'react';
import { BlueprintMode } from '../types/realEstate';

interface ArchitecturalVisualProps {
  imageSrc?: string;
  alt: string;
  blueprintMode: BlueprintMode;
  title?: string;
  subtitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function BlueprintSvg({
  mode,
  title,
  subtitle,
}: {
  mode: BlueprintMode;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101014] select-none">
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        role="img"
        aria-label={title ? `${title} architectural schematic` : 'Architectural schematic'}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${mode}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(244, 242, 237, 0.05)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id={`glow-${mode}`} cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="rgba(212, 175, 106, 0.14)" />
            <stop offset="100%" stopColor="rgba(10, 10, 11, 0)" />
          </radialGradient>
        </defs>

        <rect width="800" height="600" fill="#101014" />
        <rect width="800" height="600" fill={`url(#grid-${mode})`} />
        <rect width="800" height="600" fill={`url(#glow-${mode})`} />

        {/* Frame border */}
        <rect
          x="32"
          y="32"
          width="736"
          height="536"
          fill="none"
          stroke="rgba(212, 175, 106, 0.25)"
          strokeWidth="1"
        />

        {/* Mode-specific architectural drawing */}
        {mode === 'condo-plan' && (
          <g stroke="#D4AF6A" fill="none" strokeWidth="1.5">
            {/* Outer suite shell */}
            <rect x="160" y="130" width="480" height="310" strokeWidth="2.2" />
            {/* Balcony deck */}
            <rect
              x="160"
              y="440"
              width="310"
              height="52"
              stroke="rgba(212, 175, 106, 0.65)"
              strokeDasharray="6 4"
            />
            {/* Interior partitions */}
            <line x1="360" y1="130" x2="360" y2="330" />
            <line x1="360" y1="260" x2="640" y2="260" />
            <line x1="490" y1="130" x2="490" y2="260" />
            <line x1="160" y1="330" x2="470" y2="330" strokeDasharray="4 4" strokeOpacity="0.6" />
            {/* Door swing arcs */}
            <path d="M 360 190 A 38 38 0 0 1 398 228" strokeOpacity="0.7" />
            <path d="M 490 260 A 34 34 0 0 0 456 294" strokeOpacity="0.7" />
            {/* Architectural annotations */}
            <g fill="rgba(244, 242, 237, 0.68)" stroke="none" fontSize="13" fontFamily="monospace">
              <text x="190" y="230">PRIMARY LIVING / DINING</text>
              <text x="385" y="198">BEDROOM 01</text>
              <text x="515" y="198">SUITE 02</text>
              <text x="455" y="360">KITCHEN &amp; UTILITY</text>
              <text x="235" y="472" fill="#D4AF6A">PRIVATE BALCONY TERRACE</text>
            </g>
          </g>
        )}

        {mode === 'residence-plan' && (
          <g stroke="#D4AF6A" fill="none" strokeWidth="1.5">
            {/* Lot setback dashed line */}
            <rect
              x="120"
              y="105"
              width="560"
              height="380"
              stroke="rgba(244, 242, 237, 0.25)"
              strokeDasharray="8 6"
            />
            {/* Main L-shaped residence */}
            <path d="M 165 145 H 625 V 325 H 415 V 440 H 165 Z" strokeWidth="2.2" />
            {/* Courtyard terrace */}
            <rect x="415" y="325" width="210" height="115" stroke="rgba(212, 175, 106, 0.55)" />
            <line x1="435" y1="350" x2="605" y2="350" strokeOpacity="0.4" />
            <line x1="435" y1="380" x2="605" y2="380" strokeOpacity="0.4" />
            {/* Interior zones */}
            <line x1="330" y1="145" x2="330" y2="440" />
            <line x1="470" y1="145" x2="470" y2="325" />
            <g fill="rgba(244, 242, 237, 0.68)" stroke="none" fontSize="13" fontFamily="monospace">
              <text x="195" y="245">GREAT ROOM</text>
              <text x="195" y="385">CARPORT</text>
              <text x="355" y="235">DINING</text>
              <text x="505" y="235">GUEST SUITE</text>
              <text x="455" y="408" fill="#D4AF6A">COVERED LANAI</text>
            </g>
          </g>
        )}

        {mode === 'townhome-elevation' && (
          <g stroke="#D4AF6A" fill="none" strokeWidth="1.5">
            {/* Ground baseline */}
            <line x1="110" y1="470" x2="690" y2="470" stroke="rgba(244, 242, 237, 0.45)" />
            {/* 3-storey elevation silhouette */}
            <rect x="230" y="130" width="340" height="340" strokeWidth="2.2" />
            <line x1="215" y1="130" x2="585" y2="130" strokeWidth="3" />
            {/* Floor slab lines */}
            <line x1="230" y1="245" x2="570" y2="245" strokeOpacity="0.55" />
            <line x1="230" y1="360" x2="570" y2="360" strokeOpacity="0.55" />
            {/* Architectural glazing */}
            <rect x="260" y="155" width="120" height="70" />
            <rect x="410" y="155" width="130" height="70" />
            <rect x="260" y="270" width="120" height="70" />
            <rect x="405" y="270" width="135" height="70" />
            {/* Recessed carport & entry */}
            <rect x="260" y="380" width="175" height="90" strokeOpacity="0.7" />
            <rect x="460" y="380" width="80" height="90" />
            <g fill="rgba(244, 242, 237, 0.55)" stroke="none" fontSize="11" fontFamily="monospace">
              <text x="595" y="190">LEVEL 03 · SUITES</text>
              <text x="595" y="305">LEVEL 02 · LIVING</text>
              <text x="595" y="425">LEVEL 01 · ENTRY</text>
            </g>
          </g>
        )}

        {mode === 'site-plan' && (
          <g stroke="#D4AF6A" fill="none" strokeWidth="1.5">
            {/* Topographic contour lines */}
            <path d="M 90 190 Q 340 130 710 210" strokeOpacity="0.28" />
            <path d="M 90 270 Q 380 215 710 295" strokeOpacity="0.35" />
            <path d="M 90 360 Q 410 305 710 385" strokeOpacity="0.28" />
            {/* Parcel boundary */}
            <polygon
              points="180,150 580,130 620,420 200,455"
              strokeWidth="2.4"
              fill="rgba(212, 175, 106, 0.04)"
            />
            {/* Buildable envelope */}
            <polygon
              points="235,200 530,185 555,375 245,400"
              strokeDasharray="6 4"
              strokeOpacity="0.75"
            />
            {/* Access road */}
            <line x1="120" y1="490" x2="680" y2="450" stroke="rgba(244, 242, 237, 0.45)" strokeWidth="2" />
            <g fill="rgba(244, 242, 237, 0.68)" stroke="none" fontSize="12" fontFamily="monospace">
              <text x="315" y="285">BUILDABLE ENVELOPE</text>
              <text x="320" y="308" fill="#D4AF6A">CORNER / RIDGE PARCEL</text>
              <text x="295" y="505">12M PAVED ACCESS ROAD</text>
            </g>
          </g>
        )}

        {/* Compass indicator */}
        <g transform="translate(705, 92)" stroke="rgba(212, 175, 106, 0.7)" fill="none" strokeWidth="1.2">
          <circle cx="0" cy="0" r="20" />
          <path d="M 0 -15 L 4 2 L 0 -2 L -4 2 Z" fill="#D4AF6A" />
          <text
            x="-4"
            y="-25"
            fill="#D4AF6A"
            stroke="none"
            fontSize="11"
            fontFamily="monospace"
          >
            N
          </text>
        </g>

        {/* Subtle editorial caption strip */}
        {(title || subtitle) && (
          <g transform="translate(56, 536)">
            <text
              x="0"
              y="0"
              fill="rgba(244, 242, 237, 0.65)"
              fontSize="12"
              fontFamily="monospace"
              letterSpacing="1.5"
            >
              {(subtitle || 'ARCHITECTURAL SCHEMATIC').toUpperCase()}
              {title ? ` · ${title.toUpperCase()}` : ''}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function ArchitecturalVisual({
  imageSrc,
  alt,
  blueprintMode,
  title,
  subtitle,
  className = '',
  imgClassName = '',
  priority = false,
}: ArchitecturalVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!imageSrc || failed) {
    return (
      <div className={`relative overflow-hidden bg-[#101014] ${className}`}>
        <BlueprintSvg mode={blueprintMode} title={title} subtitle={subtitle} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#131316] ${className}`}>
      <img
        src={imageSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
}
