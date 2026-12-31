import type { AngleKind, PolygonKind, VisualSpec } from '../types';

interface MathVisualProps {
  visual: VisualSpec;
  compact?: boolean;
}

export function MathVisual({ visual, compact = false }: MathVisualProps) {
  switch (visual.kind) {
    case 'protractor':
      return <ProtractorVisual degrees={visual.degrees} showLabel={visual.showLabel} caption={visual.caption} compact={compact} />;
    case 'angle':
      return (
        <AngleVisual
          degrees={visual.degrees}
          angleType={visual.angleType}
          vertexName={visual.vertexName}
          rayA={visual.rayA}
          rayB={visual.rayB}
          compact={compact}
        />
      );
    case 'clock':
      return <ClockVisual hour={visual.hour} minute={visual.minute} showArc={visual.showArc} caption={visual.caption} compact={compact} />;
    case 'polygon':
      return (
        <PolygonVisual
          shape={visual.shape}
          showTicks={visual.showTicks}
          showRightAngles={visual.showRightAngles}
          showParallel={visual.showParallel}
          showDiagonals={visual.showDiagonals}
          labels={visual.labels}
          caption={visual.caption}
          compact={compact}
        />
      );
    case 'bar-chart':
      return (
        <BarChartVisual
          title={visual.title}
          yLabel={visual.yLabel}
          maxY={visual.maxY}
          stepY={visual.stepY}
          showValues={visual.showValues}
          data={visual.data}
          compact={compact}
        />
      );
    case 'pictogram':
      return (
        <PictogramVisual
          title={visual.title}
          symbolType={visual.symbolType}
          unitPerSymbol={visual.unitPerSymbol}
          symbolLabel={visual.symbolLabel}
          rows={visual.rows}
          compact={compact}
        />
      );
    case 'freq-table':
      return <FreqTableVisual title={visual.title} colHeaders={visual.colHeaders} rows={visual.rows} compact={compact} />;
    case 'place-value':
      return <PlaceValueVisual digits={visual.digits} highlightIndex={visual.highlightIndex} caption={visual.caption} compact={compact} />;
    case 'compare-cards':
      return (
        <CompareCardsVisual
          cards={visual.cards}
          mode={visual.mode}
          highlightIndex={visual.highlightIndex}
          caption={visual.caption}
          compact={compact}
        />
      );
    case 'word-story':
      return <WordStoryVisual title={visual.title} items={visual.items} note={visual.note} compact={compact} />;
  }
}

// =========================================================
// 1. BUSUR DERAJAT (PROTRACTOR SVG)
// =========================================================
function ProtractorVisual({
  degrees,
  showLabel,
  caption,
  compact,
}: {
  degrees: number;
  showLabel?: boolean;
  caption?: string;
  compact?: boolean;
}) {
  const cx = 190;
  const cy = 175;
  const rOuter = 135;
  const rInner = 108;
  const rad = (degrees * Math.PI) / 180;
  const rayX = cx + (rOuter + 14) * Math.cos(rad);
  const rayY = cy - (rOuter + 14) * Math.sin(rad);

  const arcR = 52;
  const arcX = cx + arcR * Math.cos(rad);
  const arcY = cy - arcR * Math.sin(rad);
  const largeArc = degrees > 180 ? 1 : 0;

  const ticks = Array.from({ length: 19 }, (_, i) => i * 10);
  const minorTicks = Array.from({ length: 37 }, (_, i) => i * 5).filter((d) => d % 10 !== 0);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 380 212"
        className={compact ? 'h-auto w-full max-w-[260px]' : 'h-auto w-full max-w-[420px]'}
        role="img"
        aria-label={`Busur derajat menunjukkan sudut ${showLabel ? `${degrees} derajat` : 'tertentu'}`}
      >
        {/* Protractor semi-circle body */}
        <path
          d={`M ${cx - rOuter} ${cy} A ${rOuter} ${rOuter} 0 0 1 ${cx + rOuter} ${cy} Z`}
          fill="#E0F2FE"
          fillOpacity="0.6"
          stroke="#0284C7"
          strokeWidth="2.2"
        />
        <path
          d={`M ${cx - 56} ${cy} A 56 56 0 0 1 ${cx + 56} ${cy}`}
          fill="#FFFFFF"
          stroke="#7DD3FC"
          strokeWidth="1.5"
        />
        <line x1={cx - rOuter} y1={cy} x2={cx + rOuter} y2={cy} stroke="#0284C7" strokeWidth="2.2" />

        {/* Shaded measured angle wedge */}
        <path
          d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcX} ${arcY} Z`}
          fill="#F59E0B"
          fillOpacity="0.3"
          stroke="#D97706"
          strokeWidth="2"
        />

        {/* Minor 5-degree ticks */}
        {minorTicks.map((d) => {
          const a = (d * Math.PI) / 180;
          const x1 = cx + (rOuter - 7) * Math.cos(a);
          const y1 = cy - (rOuter - 7) * Math.sin(a);
          const x2 = cx + rOuter * Math.cos(a);
          const y2 = cy - rOuter * Math.sin(a);
          return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0369A1" strokeWidth="1" opacity="0.65" />;
        })}

        {/* Major 10-degree ticks and inner scale numbers (0° on right -> 180° on left) */}
        {ticks.map((d) => {
          const a = (d * Math.PI) / 180;
          const x1 = cx + (rOuter - 13) * Math.cos(a);
          const y1 = cy - (rOuter - 13) * Math.sin(a);
          const x2 = cx + rOuter * Math.cos(a);
          const y2 = cy - rOuter * Math.sin(a);
          const txInner = cx + rInner * Math.cos(a);
          const tyInner = cy - rInner * Math.sin(a);
          const showNum = d % 10 === 0;

          return (
            <g key={d}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0C4A6E" strokeWidth={d % 30 === 0 ? '2' : '1.2'} />
              {showNum && (
                <text
                  x={txInner}
                  y={tyInner + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={d === 90 || d === 0 || d === 180 ? '700' : '600'}
                  fill={d === degrees ? '#B45309' : '#0C4A6E'}
                >
                  {d}
                </text>
              )}
            </g>
          );
        })}

        {/* Baseline ray (0° right) */}
        <line x1={cx} y1={cy} x2={cx + rOuter + 14} y2={cy} stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
        {/* Measured ray */}
        <line x1={cx} y1={cy} x2={rayX} y2={rayY} stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
        {/* Center vertex */}
        <circle cx={cx} cy={cy} r="5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Degree label inside arc if allowed */}
        {showLabel && (
          <text
            x={cx + 34 * Math.cos(rad / 2)}
            y={cy - 34 * Math.sin(rad / 2) + 4}
            textAnchor="middle"
            fontSize="13"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fill="#92400E"
          >
            {degrees}°
          </text>
        )}
      </svg>
      {caption && <p className="mt-1 text-xs font-medium text-slate-500">{caption}</p>}
    </div>
  );
}

// =========================================================
// 2. SUDUT GEOMETRI (ANGLE SVG)
// =========================================================
function AngleVisual({
  degrees,
  angleType,
  vertexName = 'O',
  rayA = 'A',
  rayB = 'B',
  compact,
}: {
  degrees: number;
  angleType?: AngleKind;
  vertexName?: string;
  rayA?: string;
  rayB?: string;
  compact?: boolean;
}) {
  const cx = degrees >= 120 ? 150 : 90;
  const cy = 135;
  const len = 105;
  const rad = (degrees * Math.PI) / 180;
  const bx = cx + len * Math.cos(rad);
  const by = cy - len * Math.sin(rad);
  const ax = cx + len;
  const ay = cy;

  const arcR = 36;
  const arcX = cx + arcR * Math.cos(rad);
  const arcY = cy - arcR * Math.sin(rad);

  const colorMap: Record<AngleKind, { stroke: string; fill: string }> = {
    lancip: { stroke: '#0284C7', fill: '#BAE6FD' },
    siku: { stroke: '#059669', fill: '#A7F3D0' },
    tumpul: { stroke: '#D97706', fill: '#FDE68A' },
    lurus: { stroke: '#E11D48', fill: '#FECDD3' },
  };
  const palette = colorMap[angleType ?? 'lancip'];

  return (
    <svg
      viewBox="0 0 300 175"
      className={compact ? 'h-auto w-full max-w-[230px]' : 'h-auto w-full max-w-[330px]'}
      role="img"
      aria-label={`Diagram sudut ${vertexName}`}
    >
      {/* Angle arc or right-angle square */}
      {angleType === 'siku' || degrees === 90 ? (
        <rect
          x={cx}
          y={cy - 26}
          width="26"
          height="26"
          fill={palette.fill}
          fillOpacity="0.55"
          stroke={palette.stroke}
          strokeWidth="2.4"
        />
      ) : (
        <path
          d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${arcX} ${arcY} Z`}
          fill={palette.fill}
          fillOpacity="0.55"
          stroke={palette.stroke}
          strokeWidth="2.4"
        />
      )}

      {/* Rays */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />

      {/* Vertex & Arrow tips */}
      <circle cx={cx} cy={cy} r="5" fill={palette.stroke} stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx={ax} cy={ay} r="3.5" fill="#0F172A" />
      <circle cx={bx} cy={by} r="3.5" fill="#0F172A" />

      {/* Labels */}
      <text x={cx} y={cy + 23} textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155" fontFamily="Outfit, sans-serif">
        {vertexName}
      </text>
      <text x={ax + 12} y={ay + 5} textAnchor="start" fontSize="14" fontWeight="700" fill="#334155" fontFamily="Outfit, sans-serif">
        {rayA}
      </text>
      <text
        x={bx + (degrees > 100 ? -14 : 10)}
        y={by - 10}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill="#334155"
        fontFamily="Outfit, sans-serif"
      >
        {rayB}
      </text>
    </svg>
  );
}

// =========================================================
// 3. JAM DINDING (CLOCK SVG)
// =========================================================
function ClockVisual({
  hour,
  minute,
  showArc = true,
  caption,
  compact,
}: {
  hour: number;
  minute: number;
  showArc?: boolean;
  caption?: string;
  compact?: boolean;
}) {
  const cx = 110;
  const cy = 110;
  const r = 90;

  // 0 deg = 12 o'clock, clockwise positive
  const minAngleDeg = minute * 6;
  const hourAngleDeg = ((hour % 12) + minute / 60) * 30;

  const toXY = (degFrom12: number, radius: number) => {
    const rad = ((degFrom12 - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const hrTip = toXY(hourAngleDeg, 50);
  const minTip = toXY(minAngleDeg, 69);

  // Arc for smaller angle between minute & hour hands
  let startDeg = minAngleDeg;
  let endDeg = hourAngleDeg;
  let diff = (endDeg - startDeg + 360) % 360;
  if (diff > 180) {
    startDeg = hourAngleDeg;
    endDeg = minAngleDeg;
    diff = 360 - diff;
  }
  const arcR = 34;
  const p1 = toXY(startDeg, arcR);
  const p2 = toXY(endDeg, arcR);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 220 220"
        className={compact ? 'h-auto w-full max-w-[165px]' : 'h-auto w-full max-w-[235px]'}
        role="img"
        aria-label={`Jam dinding menunjukkan pukul ${hour}:${String(minute).padStart(2, '0')}`}
      >
        <circle cx={cx} cy={cy} r={r + 8} fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
        <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />

        {/* Minute ticks */}
        {Array.from({ length: 60 }, (_, i) => {
          const isHour = i % 5 === 0;
          const outer = toXY(i * 6, r - 3);
          const inner = toXY(i * 6, isHour ? r - 11 : r - 6);
          return (
            <line
              key={i}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke={isHour ? '#0F172A' : '#94A3B8'}
              strokeWidth={isHour ? '2.5' : '1'}
            />
          );
        })}

        {/* Numbers 1..12 */}
        {Array.from({ length: 12 }, (_, i) => {
          const n = i + 1;
          const pos = toXY(n * 30, r - 23);
          return (
            <text
              key={n}
              x={pos.x}
              y={pos.y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
              fill="#1E293B"
            >
              {n}
            </text>
          );
        })}

        {/* Highlighted angle sector */}
        {showArc && diff > 0 && (
          <path
            d={
              diff === 180
                ? `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${arcR} ${arcR} 0 0 1 ${p2.x} ${p2.y} Z`
                : `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${arcR} ${arcR} 0 0 1 ${p2.x} ${p2.y} Z`
            }
            fill="#F59E0B"
            fillOpacity="0.32"
            stroke="#D97706"
            strokeWidth="2"
          />
        )}

        {/* Hands */}
        <line x1={cx} y1={cy} x2={minTip.x} y2={minTip.y} stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={hrTip.x} y2={hrTip.y} stroke="#E11D48" strokeWidth="6" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="6.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
      {caption && <p className="mt-1 text-xs font-semibold text-slate-600">{caption}</p>}
    </div>
  );
}

// =========================================================
// 4. BANGUN DATAR (POLYGON SVG)
// =========================================================
interface Pt { x: number; y: number }

const SHAPE_DATA: Record<
  PolygonKind,
  {
    pts: Pt[];
    fill: string;
    stroke: string;
    ticks?: { a: number; b: number; count: number }[];
    rightAngles?: number[];
    parallel?: { a: number; b: number; count: number }[];
    diagonals?: [number, number][];
    labelPos?: { x: number; y: number }[];
  }
> = {
  'segitiga-sama-sisi': {
    pts: [{ x: 160, y: 28 }, { x: 245, y: 170 }, { x: 75, y: 170 }],
    fill: '#D1FAE5', stroke: '#059669',
    ticks: [{ a: 0, b: 1, count: 1 }, { a: 1, b: 2, count: 1 }, { a: 2, b: 0, count: 1 }],
  },
  'segitiga-sama-kaki': {
    pts: [{ x: 160, y: 24 }, { x: 222, y: 172 }, { x: 98, y: 172 }],
    fill: '#CCFBF1', stroke: '#0D9488',
    ticks: [{ a: 0, b: 1, count: 1 }, { a: 2, b: 0, count: 1 }],
  },
  'segitiga-sembarang': {
    pts: [{ x: 108, y: 38 }, { x: 256, y: 166 }, { x: 64, y: 166 }],
    fill: '#FEF3C7', stroke: '#D97706',
    labelPos: [{ x: 196, y: 92 }, { x: 160, y: 185 }, { x: 66, y: 102 }],
  },
  'segitiga-siku-siku': {
    pts: [{ x: 86, y: 36 }, { x: 86, y: 168 }, { x: 246, y: 168 }],
    fill: '#E0F2FE', stroke: '#0284C7',
    rightAngles: [1],
  },
  persegi: {
    pts: [{ x: 96, y: 38 }, { x: 224, y: 38 }, { x: 224, y: 166 }, { x: 96, y: 166 }],
    fill: '#D1FAE5', stroke: '#059669',
    ticks: [{ a: 0, b: 1, count: 1 }, { a: 1, b: 2, count: 1 }, { a: 2, b: 3, count: 1 }, { a: 3, b: 0, count: 1 }],
    rightAngles: [0, 1, 2, 3],
  },
  'persegi-panjang': {
    pts: [{ x: 62, y: 52 }, { x: 258, y: 52 }, { x: 258, y: 158 }, { x: 62, y: 158 }],
    fill: '#E0F2FE', stroke: '#0284C7',
    ticks: [{ a: 0, b: 1, count: 2 }, { a: 2, b: 3, count: 2 }, { a: 1, b: 2, count: 1 }, { a: 3, b: 0, count: 1 }],
    rightAngles: [0, 1, 2, 3],
  },
  jajargenjang: {
    pts: [{ x: 98, y: 50 }, { x: 258, y: 50 }, { x: 222, y: 158 }, { x: 62, y: 158 }],
    fill: '#E0E7FF', stroke: '#4338CA',
    ticks: [{ a: 0, b: 1, count: 2 }, { a: 2, b: 3, count: 2 }, { a: 1, b: 2, count: 1 }, { a: 3, b: 0, count: 1 }],
    parallel: [{ a: 0, b: 1, count: 1 }, { a: 3, b: 2, count: 1 }],
  },
  'belah-ketupat': {
    pts: [{ x: 160, y: 24 }, { x: 244, y: 102 }, { x: 160, y: 180 }, { x: 76, y: 102 }],
    fill: '#FFE4E6', stroke: '#E11D48',
    ticks: [{ a: 0, b: 1, count: 1 }, { a: 1, b: 2, count: 1 }, { a: 2, b: 3, count: 1 }, { a: 3, b: 0, count: 1 }],
    diagonals: [[0, 2], [1, 3]],
  },
  'layang-layang': {
    pts: [{ x: 160, y: 20 }, { x: 228, y: 78 }, { x: 160, y: 184 }, { x: 92, y: 78 }],
    fill: '#FEF3C7', stroke: '#D97706',
    ticks: [{ a: 0, b: 1, count: 1 }, { a: 3, b: 0, count: 1 }, { a: 1, b: 2, count: 2 }, { a: 2, b: 3, count: 2 }],
    diagonals: [[0, 2], [1, 3]],
  },
  'trapesium-sama-kaki': {
    pts: [{ x: 104, y: 48 }, { x: 216, y: 48 }, { x: 258, y: 160 }, { x: 62, y: 160 }],
    fill: '#D1FAE5', stroke: '#059669',
    ticks: [{ a: 3, b: 0, count: 1 }, { a: 1, b: 2, count: 1 }],
    parallel: [{ a: 0, b: 1, count: 1 }, { a: 3, b: 2, count: 1 }],
  },
  'trapesium-siku': {
    pts: [{ x: 86, y: 48 }, { x: 196, y: 48 }, { x: 250, y: 160 }, { x: 86, y: 160 }],
    fill: '#E0F2FE', stroke: '#0284C7',
    rightAngles: [0, 3],
    parallel: [{ a: 0, b: 1, count: 1 }, { a: 3, b: 2, count: 1 }],
  },
};

function drawTick(p1: Pt, p2: Pt, count: number, color: string, key: string) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const spacing = 5.5;
  const half = 7;

  return (
    <g key={key}>
      {Array.from({ length: count }, (_, i) => {
        const offset = (i - (count - 1) / 2) * spacing;
        const cx = mx + ux * offset;
        const cy = my + uy * offset;
        return (
          <line
            key={i}
            x1={cx - nx * half}
            y1={cy - ny * half}
            x2={cx + nx * half}
            y2={cy + ny * half}
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function drawParallelArrow(p1: Pt, p2: Pt, color: string, key: string) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const size = 6.5;

  const tipX = mx + ux * size * 0.6;
  const tipY = my + uy * size * 0.6;
  const aX = mx - ux * size + nx * size * 0.8;
  const aY = my - uy * size + ny * size * 0.8;
  const bX = mx - ux * size - nx * size * 0.8;
  const bY = my - uy * size - ny * size * 0.8;

  return (
    <polyline
      key={key}
      points={`${aX},${aY} ${tipX},${tipY} ${bX},${bY}`}
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function drawRightAngleMarker(pts: Pt[], idx: number, color: string, key: string) {
  const prev = pts[(idx - 1 + pts.length) % pts.length];
  const curr = pts[idx];
  const next = pts[(idx + 1) % pts.length];
  const d1 = { x: prev.x - curr.x, y: prev.y - curr.y };
  const d2 = { x: next.x - curr.x, y: next.y - curr.y };
  const l1 = Math.hypot(d1.x, d1.y) || 1;
  const l2 = Math.hypot(d2.x, d2.y) || 1;
  const s = 14;
  const u1 = { x: (d1.x / l1) * s, y: (d1.y / l1) * s };
  const u2 = { x: (d2.x / l2) * s, y: (d2.y / l2) * s };

  return (
    <polyline
      key={key}
      points={`${curr.x + u1.x},${curr.y + u1.y} ${curr.x + u1.x + u2.x},${curr.y + u1.y + u2.y} ${curr.x + u2.x},${curr.y + u2.y}`}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
    />
  );
}

function PolygonVisual({
  shape,
  showTicks,
  showRightAngles,
  showParallel,
  showDiagonals,
  labels,
  caption,
  compact,
}: {
  shape: PolygonKind;
  showTicks?: boolean;
  showRightAngles?: boolean;
  showParallel?: boolean;
  showDiagonals?: boolean;
  labels?: string[];
  caption?: string;
  compact?: boolean;
}) {
  const def = SHAPE_DATA[shape];
  const polyPoints = def.pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 320 202"
        className={compact ? 'h-auto w-full max-w-[230px]' : 'h-auto w-full max-w-[340px]'}
        role="img"
        aria-label={`Gambar bangun datar ${shape.replace(/-/g, ' ')}`}
      >
        <polygon points={polyPoints} fill={def.fill} stroke={def.stroke} strokeWidth="3.2" strokeLinejoin="round" />

        {showDiagonals &&
          def.diagonals?.map(([i, j], k) => (
            <line
              key={k}
              x1={def.pts[i].x}
              y1={def.pts[i].y}
              x2={def.pts[j].x}
              y2={def.pts[j].y}
              stroke={def.stroke}
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.8"
            />
          ))}

        {showRightAngles &&
          def.rightAngles?.map((idx) => drawRightAngleMarker(def.pts, idx, def.stroke, `ra-${idx}`))}

        {showTicks &&
          def.ticks?.map((t, k) => drawTick(def.pts[t.a], def.pts[t.b], t.count, '#0F172A', `tk-${k}`))}

        {showParallel &&
          def.parallel?.map((p, k) => drawParallelArrow(def.pts[p.a], def.pts[p.b], '#E11D48', `pa-${k}`))}

        {labels &&
          def.labelPos &&
          labels.map((lbl, idx) => {
            const pos = def.labelPos![idx];
            if (!pos) return null;
            return (
              <text
                key={idx}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                fill="#0F172A"
              >
                {lbl}
              </text>
            );
          })}
      </svg>
      {caption && <p className="mt-1 text-xs font-medium text-slate-600">{caption}</p>}
    </div>
  );
}

// =========================================================
// 5. DIAGRAM BATANG (BAR CHART SVG)
// =========================================================
function BarChartVisual({
  title,
  yLabel,
  maxY,
  stepY = 10,
  showValues = true,
  data,
  compact,
}: {
  title: string;
  yLabel: string;
  maxY?: number;
  stepY?: number;
  showValues?: boolean;
  data: { label: string; value: number; color?: string }[];
  compact?: boolean;
}) {
  const computedMax = maxY ?? Math.ceil(Math.max(...data.map((d) => d.value)) / stepY) * stepY;
  const chartLeft = 56;
  const chartTop = 36;
  const chartW = 330;
  const chartH = 155;
  const chartBottom = chartTop + chartH;

  const yTicks: number[] = [];
  for (let v = 0; v <= computedMax; v += stepY) yTicks.push(v);

  const slotW = chartW / data.length;
  const barW = Math.min(44, slotW * 0.58);

  return (
    <div className="flex w-full flex-col items-center">
      <p className="mb-1 text-center text-sm font-bold text-slate-800">{title}</p>
      <svg
        viewBox="0 0 410 226"
        className={compact ? 'h-auto w-full max-w-[300px]' : 'h-auto w-full max-w-[460px]'}
        role="img"
        aria-label={`Diagram batang ${title}`}
      >
        {/* Gridlines & Y ticks */}
        {yTicks.map((val) => {
          const y = chartBottom - (val / computedMax) * chartH;
          return (
            <g key={val}>
              <line x1={chartLeft} y1={y} x2={chartLeft + chartW} y2={y} stroke={val === 0 ? '#475569' : '#E2E8F0'} strokeWidth={val === 0 ? '2' : '1'} />
              <text
                x={chartLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fill="#475569"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Y axis line */}
        <line x1={chartLeft} y1={chartTop} x2={chartLeft} y2={chartBottom} stroke="#475569" strokeWidth="2" />

        {/* Y axis label */}
        <text
          x={14}
          y={chartTop + chartH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${chartTop + chartH / 2})`}
          fontSize="11"
          fontWeight="600"
          fill="#64748B"
        >
          {yLabel}
        </text>

        {/* Bars */}
        {data.map((d, i) => {
          const x = chartLeft + i * slotW + (slotW - barW) / 2;
          const h = (d.value / computedMax) * chartH;
          const y = chartBottom - h;
          const color = d.color ?? '#0284C7';
          return (
            <g key={d.label}>
              <rect x={x} y={y} width={barW} height={h} rx="6" fill={color} />
              {showValues && (
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#0F172A"
                >
                  {d.value}
                </text>
              )}
              <text
                x={x + barW / 2}
                y={chartBottom + 18}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="600"
                fill="#334155"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// =========================================================
// 6. PIKTOGRAM
// =========================================================
function PictogramIcon({ type }: { type: 'book' | 'apple' | 'star' | 'ball' | 'flower' }) {
  if (type === 'apple') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 6 C12 3 15 2 16 2" stroke="#15803D" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M12 7 C8 5 4 8 4 13 C4 18 8 22 11 22 C11.6 22 12 21.5 12 21.5 C12 21.5 12.4 22 13 22 C16 22 20 18 20 13 C20 8 16 5 12 7 Z" fill="#E11D48" />
        <circle cx="9" cy="11" r="1.6" fill="#FFE4E6" opacity="0.7" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="12,2 15,8.6 22,9.4 16.8,14.2 18.2,21.2 12,17.6 5.8,21.2 7.2,14.2 2,9.4 9,8.6" fill="#F59E0B" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'book') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#0284C7" />
        <rect x="7" y="3" width="12" height="18" rx="1.5" fill="#38BDF8" />
        <rect x="9.5" y="7" width="7" height="2" rx="1" fill="#FFFFFF" />
        <rect x="9.5" y="11" width="5" height="1.8" rx="0.9" fill="#FFFFFF" opacity="0.85" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#10B981" />
    </svg>
  );
}

function PictogramVisual({
  title,
  symbolType,
  unitPerSymbol,
  symbolLabel,
  rows,
  compact,
}: {
  title: string;
  symbolType: 'book' | 'apple' | 'star' | 'ball' | 'flower';
  unitPerSymbol: number;
  symbolLabel: string;
  rows: { label: string; count: number }[];
  compact?: boolean;
}) {
  return (
    <div className={`w-full ${compact ? 'max-w-[300px]' : 'max-w-[440px]'} rounded-2xl border border-slate-200 bg-white p-4`}>
      <p className="mb-3 text-center text-sm font-bold text-slate-800">{title}</p>
      <div className="divide-y divide-slate-100">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 py-2">
            <span className="w-24 shrink-0 text-sm font-semibold text-slate-700">{r.label}</span>
            <div className="flex flex-1 flex-wrap items-center gap-1.5">
              {Array.from({ length: r.count }, (_, idx) => (
                <PictogramIcon key={idx} type={symbolType} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 border-t border-slate-100 pt-2.5 text-xs font-semibold text-slate-600">
        <span>Keterangan:</span>
        <PictogramIcon type={symbolType} />
        <span className="font-mono tabular-nums">= {unitPerSymbol} {symbolLabel}</span>
      </div>
    </div>
  );
}

// =========================================================
// 7. TABEL FREKUENSI
// =========================================================
function FreqTableVisual({
  title,
  colHeaders,
  rows,
  compact,
}: {
  title: string;
  colHeaders: [string, string];
  rows: { label: string; value: string }[];
  compact?: boolean;
}) {
  return (
    <div className={`w-full ${compact ? 'max-w-[290px]' : 'max-w-[400px]'} overflow-hidden rounded-2xl border border-slate-200 bg-white`}>
      <div className="bg-amber-50 px-4 py-2.5 text-center text-sm font-bold text-slate-900">
        {title}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-y border-slate-200 bg-slate-50 text-left text-xs font-semibold text-slate-600">
            <th className="px-4 py-2">{colHeaders[0]}</th>
            <th className="px-4 py-2 text-right">{colHeaders[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r.label}>
              <td className="px-4 py-2 font-medium text-slate-800">{r.label}</td>
              <td className="px-4 py-2 text-right font-mono font-semibold text-slate-900 tabular-nums">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// =========================================================
// 8. NILAI TEMPAT (PLACE VALUE)
// =========================================================
const PLACE_LABELS = ['Ratus Ribuan', 'Puluh Ribuan', 'Ribuan', 'Ratusan', 'Puluhan', 'Satuan'];

function PlaceValueVisual({
  digits,
  highlightIndex,
  caption,
  compact,
}: {
  digits: [string, string, string, string, string, string];
  highlightIndex?: number;
  caption?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex w-full flex-col items-center">
      <div className={`grid w-full ${compact ? 'max-w-[320px] gap-1' : 'max-w-[520px] gap-2'} grid-cols-6`}>
        {digits.map((d, idx) => {
          const isHl = idx === highlightIndex;
          return (
            <div
              key={idx}
              className={`flex flex-col items-center rounded-xl border px-1 py-2.5 text-center transition-colors ${
                isHl
                  ? 'border-rose-400 bg-rose-50 text-rose-800'
                  : 'border-slate-200 bg-white text-slate-800'
              }`}
            >
              <span className="font-mono text-2xl font-bold tabular-nums sm:text-3xl">{d}</span>
              <span className={`mt-1 text-[10px] leading-tight font-semibold ${isHl ? 'text-rose-700' : 'text-slate-500'}`}>
                {highlightIndex !== undefined && isHl ? '?' : PLACE_LABELS[idx]}
              </span>
            </div>
          );
        })}
      </div>
      {caption && <p className="mt-2.5 text-xs font-medium text-slate-500">{caption}</p>}
    </div>
  );
}

// =========================================================
// 9. KARTU PERBANDINGAN / URUTAN / POLA
// =========================================================
function CompareCardsVisual({
  cards,
  mode,
  highlightIndex,
  caption,
  compact,
}: {
  cards: string[];
  mode: 'compare' | 'order' | 'pattern' | 'single';
  highlightIndex?: number;
  caption?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className={`flex flex-wrap items-center justify-center ${compact ? 'gap-2' : 'gap-3'}`}>
        {cards.map((c, idx) => {
          const isHl = idx === highlightIndex;
          const isOperator = mode === 'compare' && idx === 1;
          return (
            <div key={`${c}-${idx}`} className="flex items-center gap-3">
              <div
                className={`rounded-2xl border px-4 py-3 text-center font-mono font-bold tabular-nums ${
                  isOperator
                    ? 'border-dashed border-rose-400 bg-rose-50 text-2xl text-rose-700 min-w-[56px]'
                    : isHl
                    ? 'border-rose-400 bg-rose-50 text-lg text-rose-800 sm:text-2xl'
                    : 'border-slate-200 bg-white text-base text-slate-900 sm:text-xl'
                }`}
              >
                {c}
              </div>
              {mode === 'pattern' && idx < cards.length - 1 && (
                <span aria-hidden="true" className="text-lg font-bold text-slate-400">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
      {caption && <p className="mt-2.5 text-xs font-medium text-slate-500">{caption}</p>}
    </div>
  );
}

// =========================================================
// 10. KARTU SOAL CERITA (WORD STORY)
// =========================================================
const TONE_MAP = {
  sky: 'bg-sky-50 border-sky-200 text-sky-900',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  rose: 'bg-rose-50 border-rose-200 text-rose-900',
  indigo: 'bg-indigo-50 border-indigo-200 text-indigo-900',
};

function WordStoryVisual({
  title,
  items,
  note,
  compact,
}: {
  title: string;
  items: { label: string; value: string; tone?: 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo' }[];
  note?: string;
  compact?: boolean;
}) {
  return (
    <div className={`w-full ${compact ? 'max-w-[300px]' : 'max-w-[440px]'} rounded-2xl border border-slate-200 bg-white p-4`}>
      <p className="mb-3 text-center text-sm font-bold text-slate-800">{title}</p>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border px-3.5 py-2.5 text-center ${TONE_MAP[item.tone ?? 'sky']}`}
          >
            <p className="text-xs font-semibold opacity-80">{item.label}</p>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>
      {note && <p className="mt-2.5 text-center text-xs font-medium text-slate-500">{note}</p>}
    </div>
  );
}
