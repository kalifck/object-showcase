"use client";

import { motion, type MotionValue } from "framer-motion";
import type { AnatomyCaliper, AnatomyExplodedLayers, XraySchematicKind } from "@/config/types";

interface XraySchematicsProps {
  kind: XraySchematicKind;
  layers?: AnatomyExplodedLayers;
  calipers: AnatomyCaliper;
  openMouthOpacity: MotionValue<number>;
  xrayOpacity: MotionValue<number>;
  baseHighlightOpacity: MotionValue<number>;
}

/** Declarative X-Ray cutaway SVGs for each supported hardware architecture */
export function XraySchematics({
  kind,
  layers,
  calipers,
  openMouthOpacity,
  xrayOpacity,
  baseHighlightOpacity,
}: XraySchematicsProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
    >
      <defs>
        <pattern id="xray-hatch" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="2.5" stroke="var(--brand-accent)" strokeOpacity="0.28" strokeWidth="0.4" />
        </pattern>
        <linearGradient id="xray-core-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#8DB4E2" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#07080C" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {layers && (
        <motion.g style={{ opacity: openMouthOpacity }}>
          <ellipse cx={layers.mouthEllipse.cx} cy={layers.mouthEllipse.cy} rx={layers.mouthEllipse.rx} ry={layers.mouthEllipse.ry} fill="#050609" stroke="rgba(220,226,236,0.72)" strokeWidth="0.55" />
          <ellipse
            cx={layers.mouthEllipse.cx}
            cy={layers.mouthEllipse.cy}
            rx={layers.mouthEllipse.rx - 1.6}
            ry={Math.max(1, layers.mouthEllipse.ry - 0.5)}
            fill="none"
            stroke="var(--brand-accent)"
            strokeOpacity="0.5"
            strokeWidth="0.35"
            strokeDasharray="1.6 1.2"
          />
        </motion.g>
      )}

      {kind === "vacuum-vessel" && (
        <motion.g style={{ opacity: xrayOpacity }}>
          <path d="M 28.8 29.4 L 57.2 29.4 L 57.0 66.5 L 54.4 74.2 L 53.6 97.6 L 32.4 97.6 L 31.6 74.2 L 29.0 66.5 Z" fill="url(#xray-hatch)" stroke="var(--brand-accent)" strokeOpacity="0.62" strokeWidth="0.38" />
          <path d="M 31.6 30.6 L 54.4 30.6 L 54.2 65.8 L 51.6 73.4 L 50.8 95.0 L 35.2 95.0 L 34.4 73.4 L 31.8 65.8 Z" fill="url(#xray-core-grad)" stroke="rgba(255,255,255,0.62)" strokeWidth="0.38" strokeDasharray="1.5 1" />
          {[
            { x: 36, y: 38, s: 7, r: -11, stroke: "var(--brand-accent)", op: 0.82 },
            { x: 43, y: 47, s: 6.5, r: 14, stroke: "rgba(232,240,255,0.65)", op: 1 },
            { x: 37.2, y: 57, s: 6, r: -7, stroke: "var(--brand-accent)", op: 0.7 },
            { x: 40.2, y: 76, s: 5.2, r: 9, stroke: "rgba(232,240,255,0.55)", op: 1 },
          ].map((c) => (
            <rect
              key={`${c.x}-${c.y}`}
              x={c.x}
              y={c.y}
              width={c.s}
              height={c.s}
              rx="1.1"
              transform={`rotate(${c.r} ${c.x + c.s / 2} ${c.y + c.s / 2})`}
              fill="rgba(255,255,255,0.05)"
              stroke={c.stroke}
              strokeWidth="0.34"
              strokeOpacity={c.op}
            />
          ))}
          <text x="43.0" y="69.6" textAnchor="middle" fill="#F5F5F7" fontSize="2.2" className="font-mono">VACUUM GAP</text>
          <text x="43.0" y="92.0" textAnchor="middle" fill="var(--brand-accent)" fontSize="1.9" className="font-mono">SEALED BASE</text>
        </motion.g>
      )}

      {kind === "pid-kettle" && (
        <motion.g style={{ opacity: xrayOpacity }}>
          <path d="M 35.8 33 L 68.8 33 L 71.8 81.5 L 32.8 81.5 Z" fill="url(#xray-core-grad)" stroke="var(--brand-accent)" strokeOpacity="0.58" strokeWidth="0.36" strokeDasharray="1.6 1.1" />
          <ellipse cx="52.3" cy="77.2" rx="15.5" ry="2.6" fill="none" stroke="var(--brand-accent)" strokeWidth="0.75" />
          <ellipse cx="52.3" cy="74.2" rx="13.8" ry="2.1" fill="none" stroke="rgba(255,232,190,0.68)" strokeWidth="0.45" strokeDasharray="2 1" />
          {[44, 52.3, 60.5].map((cx, i) => (
            <path key={cx} d={`M ${cx} 71 Q ${cx + (i % 2 === 0 ? -2.5 : 2.5)} 58, ${cx} 45`} fill="none" stroke="var(--brand-accent)" strokeOpacity="0.5" strokeWidth="0.36" strokeDasharray="1.4 1.2" />
          ))}
          <line x1="62" x2="62" y1="81.5" y2="66" stroke="#F5F5F7" strokeWidth="0.5" />
          <circle cx="62" cy="65.5" r="1.1" fill="var(--brand-accent)" />
          <rect x="33" y="86.5" width="38.5" height="6" rx="1" fill="url(#xray-hatch)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.32" />
          <text x="52.3" y="42.5" textAnchor="middle" fill="#F5F5F7" fontSize="2.1" className="font-mono">93.0°C PID</text>
          <text x="52.3" y="84.8" textAnchor="middle" fill="var(--brand-accent)" fontSize="1.9" className="font-mono">1200W CORE</text>
        </motion.g>
      )}

      {kind === "acoustic-monitor" && (
        <motion.g style={{ opacity: xrayOpacity }}>
          <rect x="25.5" y="19" width="45" height="75.5" rx="4.5" fill="url(#xray-hatch)" stroke="var(--brand-accent)" strokeOpacity="0.52" strokeWidth="0.35" />
          <circle cx="48" cy="36.5" r="11.5" fill="rgba(7,8,12,0.45)" stroke="var(--brand-accent)" strokeWidth="0.45" />
          <circle cx="48" cy="36.5" r="6.5" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="0.38" strokeDasharray="1.4 1" />
          <circle cx="48" cy="36.5" r="2.2" fill="var(--brand-accent)" />
          <circle cx="48" cy="69.5" r="17.5" fill="rgba(7,8,12,0.5)" stroke="var(--brand-accent)" strokeWidth="0.5" />
          <circle cx="48" cy="69.5" r="12.2" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.38" strokeDasharray="2 1.2" />
          <circle cx="48" cy="69.5" r="6.0" fill="color-mix(in srgb, var(--brand-accent) 22%, transparent)" stroke="var(--brand-accent)" strokeWidth="0.42" />
          <rect x="30.5" y="49.5" width="35" height="4.2" rx="0.8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.3" />
          <text x="48" y="52.4" textAnchor="middle" fill="#F5F5F7" fontSize="1.8" className="font-mono">42 WH LI-ION</text>
          <text x="48" y="91.5" textAnchor="middle" fill="var(--brand-accent)" fontSize="2.0" className="font-mono">CLASS-D 48W</text>
        </motion.g>
      )}

      <motion.g style={{ opacity: baseHighlightOpacity }}>
        <ellipse
          cx={(calipers.baseLeftPct + calipers.baseRightPct) / 2}
          cy={calipers.baseYPct}
          rx={(calipers.baseRightPct - calipers.baseLeftPct) / 2}
          ry="1.4"
          fill="none"
          stroke="var(--brand-accent)"
          strokeWidth="0.45"
          strokeOpacity="0.82"
        />
      </motion.g>
    </svg>
  );
}
