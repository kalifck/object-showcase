import type { StressPreset, TelemetryMode, TelemetryPoint } from "@/config/types";

export function interpolateY(points: TelemetryPoint[], x: number): number {
  if (!points.length) return 0;
  if (x <= points[0].x) return points[0].y;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (x <= b.x) return a.y + ((x - a.x) / (b.x - a.x || 1)) * (b.y - a.y);
  }
  return points[points.length - 1].y;
}

/** Monotone cubic Hermite spline (Fritsch-Carlson) with zero overshoot */
export function buildMonotonePath(pts: Array<{ x: number; y: number }>): string {
  const n = pts.length;
  if (n < 2) return "";
  if (n === 2) return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;

  const dx = Array.from({ length: n - 1 }, (_, i) => pts[i + 1].x - pts[i].x || 1e-6);
  const m = dx.map((dxi, i) => (pts[i + 1].y - pts[i].y) / dxi);
  const t = [
    m[0],
    ...Array.from({ length: n - 2 }, (_, i) => (m[i] * m[i + 1] <= 0 ? 0 : (m[i] + m[i + 1]) / 2)),
    m[n - 2],
  ];

  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(m[i]) < 1e-6) {
      t[i] = t[i + 1] = 0;
    } else {
      const a = t[i] / m[i];
      const b = t[i + 1] / m[i];
      const s = a * a + b * b;
      if (s > 9) {
        const tau = 3 / Math.sqrt(s);
        t[i] = tau * a * m[i];
        t[i + 1] = tau * b * m[i];
      }
    }
  }

  return pts.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    const prev = pts[i - 1];
    const h = dx[i - 1] / 3;
    return `${d} C ${(prev.x + h).toFixed(2)} ${(prev.y + t[i - 1] * h).toFixed(2)}, ${(p.x - h).toFixed(2)} ${(p.y - t[i] * h).toFixed(2)}, ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  }, "");
}

export function deriveStressedSeries(mode: TelemetryMode, preset: StressPreset) {
  const startY = mode.primaryPoints[0].y;
  const isBattery = mode.yUnit === "%";
  const isHot = mode.id === "hot" || mode.id === "boil";

  const primary = mode.primaryPoints.map((p) => {
    const frac = Math.pow(p.x / mode.durationMax, 1.3);
    const shift = preset.primaryShiftAtEnd * (isHot ? 0.45 : 1) * frac;
    const y = isBattery ? Math.max(0, Math.min(100, p.y + shift)) : p.y + shift;
    return { x: p.x, y: Number(y.toFixed(2)) };
  });

  const baseline = mode.baselinePoints.map((p) => {
    if (preset.baselineRateMultiplier === 1) return p;
    if (isBattery) {
      return { x: p.x, y: Number((100 - Math.min(100, (100 - p.y) * preset.baselineRateMultiplier)).toFixed(2)) };
    }
    const baseDelta = 24 - startY;
    const rawFrac = Math.abs(baseDelta) > 0.1 ? Math.max(0, Math.min(1, (p.y - startY) / baseDelta)) : 1;
    const y = startY + (preset.ambientValue - startY) * Math.min(1, Math.pow(rawFrac, 1 / preset.baselineRateMultiplier));
    return { x: p.x, y: Number(y.toFixed(2)) };
  });

  return { primary, baseline };
}

export function buildDeltaPolygon(
  primary: TelemetryPoint[],
  baseline: TelemetryPoint[],
  scrubX: number,
  xToPx: (x: number) => number,
  yToPx: (y: number) => number,
  steps = 32
): string {
  if (scrubX <= 0.05) return "";
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const xv = (scrubX * i) / steps;
    const pv = interpolateY(primary, xv);
    const bv = interpolateY(baseline, xv);
    const px = xToPx(xv).toFixed(1);
    top.push(`${px} ${yToPx(Math.max(pv, bv)).toFixed(1)}`);
    bot.push(`${px} ${yToPx(Math.min(pv, bv)).toFixed(1)}`);
  }
  return `M ${top.join(" L ")} L ${bot.reverse().join(" L ")} Z`;
}
