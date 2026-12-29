export type CheckoutMode = "express_cod" | "standard_cart";
export type AmbientCanvasTheme = "frost" | "steam" | "acoustic";
export type XraySchematicKind = "vacuum-vessel" | "pid-kettle" | "acoustic-monitor";
export type GaugeKind = "cup-holder" | "laminar-pour" | "acoustic-dispersion";
export type SafetyIcon = "shield" | "droplets" | "recycle" | "zap" | "gauge" | "waves";

export interface HeadlineParts {
  prefix: string;
  accentItalic: string;
  suffix?: string;
}

export interface ColorwayConfig {
  id: string;
  name: string;
  shortName: string;
  swatchHex: string;
  accentHex: string;
  accentForeground?: string;
  imageSrc?: string;
  cssFilter: string;
  glowOpacity: number;
  skuSuffix: string;
}

export interface AnatomyHotspot {
  id: string;
  code: string;
  label: string;
  component: string;
  metric: string;
  description: string;
  pinX: number;
  pinY: number;
  checkpoint: number;
  side: "left" | "right";
  movesWithLid?: boolean;
}

export interface AnatomyCaliper {
  heightLabel: string;
  topPct: number;
  bottomPct: number;
  baseLabel: string;
  baseLeftPct: number;
  baseRightPct: number;
  baseYPct: number;
  verticalBracketX: number;
}

export interface AnatomyExplodedLayers {
  topAccessory?: string;
  lid: string;
  body: string;
  lidLiftPct: string;
  accessoryLiftPct?: string;
  showStrawStem?: boolean;
  mouthEllipse: { cx: number; cy: number; rx: number; ry: number };
}

export interface TelemetryPoint {
  x: number;
  y: number;
}

export interface StressPreset {
  id: string;
  label: string;
  shortLabel: string;
  ambientValue: number;
  ambientLabel: string;
  primaryShiftAtEnd: number;
  baselineRateMultiplier: number;
}

export interface TelemetryMode {
  id: string;
  label: string;
  durationMax: number;
  xUnit: string;
  yUnit: string;
  yDomain: [number, number];
  yTicks: number[];
  xTicks: number[];
  deltaMode: "abs" | "diff";
  primaryPoints: TelemetryPoint[];
  baselinePoints: TelemetryPoint[];
}

export interface ComparisonCell {
  rating: 0 | 1 | 2 | 3;
  value: string;
  note: string;
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  detail: string;
  columns: [ComparisonCell, ComparisonCell, ComparisonCell];
}

export interface BundleTier {
  id: string;
  label: string;
  shortLabel: string;
  compactLabel: string;
  quantity: number;
  discountPct: number;
  freeDelivery: boolean;
  subtitle: string;
  highlight?: boolean;
  highlightNote?: string;
}

interface MetricCardBase {
  code: string;
  label: string;
  value: string;
  unit: string;
}

interface SectionHead {
  sectionCode: string;
  titleParts: HeadlineParts;
  subtitle: string;
}

export interface ProductConfig {
  id: string;
  indexCode: string;
  categoryShort: string;
  ambientTheme: AmbientCanvasTheme;
  xrayKind: XraySchematicKind;
  brand: {
    wordmark: string;
    warrantyNote: string;
    originNote: string;
    whatsappNumber: string;
    siteTitle: string;
    siteDescription: string;
  };
  product: {
    name: string;
    shortName: string;
    modelCode: string;
    categoryTag: string;
    heroBackType: string;
    heroHeadlineParts: HeadlineParts;
    heroSummary: string;
    heroCtaLabel: string;
    heroImageSrc: string;
    heroImageAlt: string;
    heroHudChips: [{ label: string; value: string }, { label: string; value: string }];
    heroBaseCenterPct: number;
    heroBaseShadowWidthPct: number;
    defaultColorwayId: string;
    currency: { code: string; locale: string; decimals: number };
    basePrice: number;
    unitLabel: string;
    skuPrefix: string;
    showcaseMetrics: [string, string];
  };
  nav: { ctaLabel: string };
  checkout: {
    checkoutMode: CheckoutMode;
    sectionTitle: string;
    codBadge: string;
    codDescription: string;
    submitLabel: string;
    cartCheckoutLabel: string;
    whatsappEnabled: boolean;
    whatsappLabel: string;
    whatsappIntro: string;
    deliveryNote: string;
    standardShippingFee: number;
    confirmationNote: string;
    placeholders: { name: string; phone: string; city: string; address: string };
  };
  colorways: ColorwayConfig[];
  anatomy: SectionHead & {
    stageLabel: string;
    openActionLabel: string;
    closeActionLabel: string;
    stageStatuses: [string, string, string, string, string];
    calipers: AnatomyCaliper;
    explodedLayers?: AnatomyExplodedLayers;
    hotspots: AnatomyHotspot[];
  };
  performance: SectionHead & {
    capacity: MetricCardBase & { secondary: string; detail: string; fillRatio: number; comparisonNote: string };
    weight: MetricCardBase & { fullWeightLabel: string };
    gauge: {
      kind: GaugeKind;
      code: string;
      label: string;
      badgeLabel: string;
      primaryValue: number;
      secondaryValue: number;
      primaryLabel: string;
      secondaryLabel: string;
      ringTopLabel: string;
      sideTag: string;
      clearanceNote: string;
      detail: string;
    };
    safety: {
      code: string;
      headline: string;
      items: Array<{ title: string; spec: string; icon: SafetyIcon }>;
    };
    telemetry: {
      code: string;
      title: string;
      primaryReadoutLabel: string;
      primaryReadoutShort: string;
      baselineReadoutLabel: string;
      baselineReadoutShort: string;
      deltaReadoutLabel: string;
      deltaReadoutShort: string;
      scrubberLabel: string;
      primaryLegend: string;
      baselineLegend: string;
      defaultModeId: string;
      defaultAmbientId: string;
      defaultX: number;
      footnote: string;
      ambientPresets: StressPreset[];
      modes: TelemetryMode[];
    };
  };
  benchmark: SectionHead & {
    columnHeaders: [
      { label: string; sublabel: string },
      { label: string; sublabel: string },
      { label: string; sublabel: string }
    ];
    rows: ComparisonRow[];
  };
  bundles: SectionHead & {
    defaultBundleId: string;
    ctaLabel: string;
    tiers: BundleTier[];
  };
  stickyBar: { ctaLabel: string };
  footer: { note: string; configHint: string };
}
