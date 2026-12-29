"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ProductConfig } from "@/config/types";
import { buildDeltaPolygon, buildMonotonePath, deriveStressedSeries, interpolateY } from "@/lib/telemetry";
import { SegmentedToggle } from "./ui";

interface ThermalChartProps {
  brandId: string;
  telemetry: ProductConfig["performance"]["telemetry"];
}

export function ThermalChart({ brandId, telemetry }: ThermalChartProps) {
  const [modeId, setModeId] = useState(telemetry.defaultModeId);
  const [ambientId, setAmbientId] = useState(telemetry.defaultAmbientId);
  const [scrubX, setScrubX] = useState(telemetry.defaultX);
  const [containerW, setContainerW] = useState(640);
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setModeId(telemetry.defaultModeId);
    setAmbientId(telemetry.defaultAmbientId);
    setScrubX(telemetry.defaultX);
  }, [brandId, telemetry.defaultModeId, telemetry.defaultAmbientId, telemetry.defaultX]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e.contentRect.width > 0 && setContainerW(e.contentRect.width));
    ro.observe(el);
    setContainerW(el.getBoundingClientRect().width || 640);
    return () => ro.disconnect();
  }, []);

  const activeMode = telemetry.modes.find((m) => m.id === modeId) ?? telemetry.modes[0];
  const activeAmbient = telemetry.ambientPresets.find((a) => a.id === ambientId) ?? telemetry.ambientPresets[0];

  useEffect(() => setScrubX((v) => Math.min(activeMode.durationMax, Math.max(0, v))), [activeMode.durationMax]);

  const series = useMemo(() => deriveStressedSeries(activeMode, activeAmbient), [activeMode, activeAmbient]);

  const isCompact = containerW < 500;
  const chartW = isCompact ? Math.max(260, Math.round(containerW)) : 700;
  const chartH = isCompact ? 220 : 275;
  const pad = isCompact ? { top: 24, right: 12, bottom: 30, left: 36 } : { top: 26, right: 24, bottom: 36, left: 46 };
  const innerW = chartW - pad.left - pad.right;
  const innerH = chartH - pad.top - pad.bottom;

  const geom = useMemo(() => {
    const [yMin, yMax] = activeMode.yDomain;
    const xToPx = (x: number) => pad.left + (x / activeMode.durationMax) * innerW;
    const yToPx = (y: number) => pad.top + innerH - ((y - yMin) / (yMax - yMin || 1)) * innerH;
    return {
      xToPx,
      yToPx,
      pLine: buildMonotonePath(series.primary.map((p) => ({ x: xToPx(p.x), y: yToPx(p.y) }))),
      bLine: buildMonotonePath(series.baseline.map((p) => ({ x: xToPx(p.x), y: yToPx(p.y) }))),
      deltaPoly: buildDeltaPolygon(series.primary, series.baseline, scrubX, xToPx, yToPx),
      ambientY: yToPx(activeAmbient.ambientValue),
      floorY: pad.top + innerH,
    };
  }, [activeMode, activeAmbient, series, scrubX, innerW, innerH, pad.left, pad.top]);

  const pVal = interpolateY(series.primary, scrubX);
  const bVal = interpolateY(series.baseline, scrubX);
  const deltaVal = Math.abs(pVal - bVal);
  const laserX = geom.xToPx(scrubX);
  const sliderPct = (scrubX / activeMode.durationMax) * 100;
  const fmt = (v: number) => (activeMode.yUnit === "%" ? `${Math.round(v)}%` : `${v.toFixed(1)}${activeMode.yUnit}`);

  const updateFromClientX = (clientX: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = Math.max(pad.left, Math.min(pad.left + innerW, ((clientX - rect.left) / (rect.width || 1)) * chartW));
    setScrubX(Number((((relX - pad.left) / innerW) * activeMode.durationMax).toFixed(1)));
  };

  const xTicks = isCompact
    ? [activeMode.xTicks[0], activeMode.xTicks[Math.floor(activeMode.xTicks.length / 2)], activeMode.xTicks[activeMode.xTicks.length - 1]]
    : activeMode.xTicks;
  const gradId = `delta-gap-${brandId}-${activeMode.id}`;

  const readouts = [
    { full: telemetry.primaryReadoutLabel, short: telemetry.primaryReadoutShort, value: fmt(pVal), color: "var(--brand-accent)" },
    { full: telemetry.baselineReadoutLabel, short: telemetry.baselineReadoutShort, value: fmt(bVal), color: "#8A8F9E" },
    { full: telemetry.deltaReadoutLabel, short: telemetry.deltaReadoutShort, value: `${activeMode.deltaMode === "diff" ? "+" : ""}${fmt(deltaVal)}`, color: "#F5F5F7" },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A8F9E]">{telemetry.code}</p>
          <h3 className="mt-1.5 text-lg font-medium tracking-[-0.025em] text-[#F5F5F7] sm:text-[1.45rem]">
            {telemetry.title.replace("Time-Machine", "Time\u2011Machine")}
          </h3>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <SegmentedToggle
            role="radiogroup"
            tone="surface"
            ariaLabel="Test stress preset"
            layoutId={`ambient-pill-${brandId}`}
            activeId={activeAmbient.id}
            onSelect={setAmbientId}
            className="grid w-full grid-cols-2 sm:inline-flex sm:w-fit"
            itemClassName="min-h-[34px] px-3 py-1 text-[10.5px] sm:min-h-0"
            options={telemetry.ambientPresets.map((p) => ({
              id: p.id,
              ariaLabel: p.label,
              label: (
                <>
                  <span className="sm:hidden">{p.shortLabel}</span>
                  <span className="hidden sm:inline">{p.label}</span>
                </>
              ),
            }))}
          />
          <SegmentedToggle
            role="tablist"
            tone="accent"
            ariaLabel="Telemetry mode"
            layoutId={`mode-pill-${brandId}`}
            activeId={activeMode.id}
            onSelect={(id) => {
              const next = telemetry.modes.find((m) => m.id === id);
              setModeId(id);
              if (next) setScrubX(Math.round(next.durationMax / 2));
            }}
            className="grid w-full grid-cols-3 sm:inline-flex sm:w-fit"
            itemClassName="min-h-[34px] px-2.5 py-1 text-[10.5px] sm:min-h-0 sm:px-3"
            options={telemetry.modes.map((m) => ({ id: m.id, ariaLabel: m.label, label: m.label.split(" ")[0] }))}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-1.5 border-y border-white/[0.08] py-4 sm:gap-5">
        {readouts.map((r, i) => (
          <div key={r.full} className={i > 0 ? "border-l border-white/[0.08] pl-2 sm:pl-5" : ""}>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8A8F9E] sm:text-[10px]">
              <span className="sm:hidden">{r.short}</span>
              <span className="hidden sm:inline">{r.full}</span>
            </p>
            <p className="accent-transition mt-1 font-mono text-[1.05rem] font-medium tabular-nums tracking-[-0.03em] sm:text-3xl" style={{ color: r.color }}>
              {r.value}
            </p>
          </div>
        ))}
      </div>

      <div ref={wrapRef} className="mt-4 w-full">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${chartW} ${chartH}`}
          role="img"
          aria-label={`${telemetry.title} comparing ${telemetry.primaryLegend} and ${telemetry.baselineLegend}`}
          className="h-auto w-full cursor-crosshair touch-pan-y select-none overflow-visible"
          onPointerMove={(e) => e.pointerType === "mouse" && e.buttons > 0 && updateFromClientX(e.clientX)}
          onPointerDown={(e) => updateFromClientX(e.clientX)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {activeMode.yTicks.map((tick) => (
            <text key={tick} x={pad.left - 8} y={geom.yToPx(tick) + 3.5} textAnchor="end" className="font-mono text-[10px] tabular-nums" fill={tick === activeAmbient.ambientValue ? "#C8CDD8" : "#73798A"}>
              {tick}{activeMode.yUnit === "%" ? "%" : "°"}
            </text>
          ))}

          <line x1={pad.left} x2={pad.left + innerW} y1={geom.ambientY} y2={geom.ambientY} stroke="rgba(255,255,255,0.24)" strokeWidth={1} strokeDasharray="3 5" />
          <text x={pad.left + innerW} y={geom.ambientY - 7} textAnchor="end" className="font-mono text-[10px]" fill="#9BA0AE">
            {isCompact ? activeAmbient.shortLabel : activeAmbient.ambientLabel}
          </text>
          <line x1={pad.left} x2={pad.left + innerW} y1={geom.floorY} y2={geom.floorY} stroke="rgba(255,255,255,0.14)" strokeWidth={1} />

          {xTicks.map((xv) => (
            <g key={xv}>
              <line x1={geom.xToPx(xv)} x2={geom.xToPx(xv)} y1={geom.floorY} y2={geom.floorY + 5} stroke="rgba(255,255,255,0.18)" strokeWidth={1} />
              <text x={geom.xToPx(xv)} y={geom.floorY + 19} textAnchor={xv === 0 ? "start" : xv === activeMode.durationMax ? "end" : "middle"} className="font-mono text-[10px] tabular-nums" fill="#73798A">
                {String(xv).padStart(2, "0")}{activeMode.xUnit}
              </text>
            </g>
          ))}

          {geom.deltaPoly && <path d={geom.deltaPoly} fill={`url(#${gradId})`} />}
          <path d={geom.bLine} fill="none" stroke="#6C7382" strokeWidth={1.5} strokeDasharray="4 3" strokeLinecap="round" />
          <path d={geom.pLine} fill="none" stroke="var(--brand-accent)" strokeWidth={2.25} strokeLinecap="round" className="accent-transition" />

          <g className="pointer-events-none">
            <line x1={laserX} x2={laserX} y1={pad.top} y2={geom.floorY} stroke="var(--brand-accent)" strokeWidth={1} strokeOpacity={0.78} className="accent-transition" />
            <line x1={laserX} x2={laserX} y1={Math.min(geom.yToPx(pVal), geom.yToPx(bVal))} y2={Math.max(geom.yToPx(pVal), geom.yToPx(bVal))} stroke="rgba(255,255,255,0.45)" strokeWidth={2} />
            <circle cx={laserX} cy={geom.yToPx(bVal)} r={4} fill="#11131A" stroke="#8A8F9E" strokeWidth={1.75} />
            <circle cx={laserX} cy={geom.yToPx(pVal)} r={5} fill="var(--brand-accent)" stroke="#07080C" strokeWidth={1.75} className="accent-transition" />
            <text x={laserX} y={pad.top - 9} textAnchor={sliderPct < 14 ? "start" : sliderPct > 86 ? "end" : "middle"} fill="var(--brand-accent)" className="accent-transition font-mono text-[10px] font-medium tabular-nums">
              T+{String(Math.round(scrubX)).padStart(2, "0")}{activeMode.xUnit.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#07080C]/85 px-4 py-3">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="text-[#8A8F9E]">{telemetry.scrubberLabel}</span>
          <span className="accent-transition tabular-nums" style={{ color: "var(--brand-accent)" }}>
            {scrubX.toFixed(1)}{activeMode.xUnit} / {activeMode.durationMax}{activeMode.xUnit}
          </span>
        </div>
        <input type="range" min={0} max={activeMode.durationMax} step={0.5} value={scrubX} onChange={(e) => setScrubX(Number(e.target.value))} aria-label="Scrub elapsed timeline" className="time-slider" style={{ "--slider-pct": `${sliderPct}%` } as React.CSSProperties} />
        <div className="mt-0.5 flex justify-between font-mono text-[9.5px] tabular-nums text-[#8A8F9E]/75">
          <span>00{activeMode.xUnit}</span>
          <span>{Math.round(activeMode.durationMax / 2)}{activeMode.xUnit}</span>
          <span>{activeMode.durationMax}{activeMode.xUnit}</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8A8F9E]/80">
        <span>{telemetry.footnote}</span>
        <div className="flex items-center gap-4 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-[#F5F5F7]">
            <span className="accent-transition h-2 w-2 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
            {telemetry.primaryLegend}
          </span>
          <span className="flex items-center gap-1.5 text-[#8A8F9E]">
            <span className="h-[1.5px] w-3 bg-[#6C7382]" aria-hidden="true" />
            {telemetry.baselineLegend}
          </span>
        </div>
      </div>
    </div>
  );
}
