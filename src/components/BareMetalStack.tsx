import type { ReactNode } from "react";
import { StackReflections, type ReflectBox } from "./StackReflections";

/**
 * Isometric model of a bare-metal node: the customer's software layers sitting
 * directly on the hardware. Everything is placed in plate coordinates
 * (-120..120 on each side, z upwards) and projected by `at` / `plane`.
 */
const CX = 215;
const HALF = 120;
const GAP = 92;
const NODE_Y = 384;
const DEPTH = 34;
const VIEW: [number, number, number, number] = [-8, -4, 648, 566];

const GREEN = "#2dff7a";
const MINT = "#7dffae";

/** Transform that lays flat artwork onto the plate centred at height `cy`. */
const plane = (cy: number) => `matrix(.866 .42 -.866 .42 ${CX} ${cy})`;

/** Project one point to "x y". */
const at = (cy: number, x: number, y: number, z = 0) =>
  `${(CX + 0.866 * (x - y)).toFixed(1)} ${(cy + 0.42 * (x + y) - z).toFixed(1)}`;

const poly = (...points: string[]) => `M${points.join("L")}Z`;

type Tone = { top: string; left: string; right: string; edge: string };
const tones = {
  gpu: { top: "#1c5a35", left: "#0d2f1b", right: "#134226", edge: GREEN },
  link: { top: "#2a3a2f", left: "#131c16", right: "#1b2820", edge: "#8fa68f" },
  glass: { top: "#2b352d", left: "#141b15", right: "#1d261f", edge: "#c8d4c8" },
  live: { top: "#24b85a", left: "#0f5a2b", right: "#178040", edge: MINT },
} satisfies Record<string, Tone>;

/** A raised rectangular block. */
function Block({ cy, x, y, w, d, z, tone }: { cy: number; x: number; y: number; w: number; d: number; z: number; tone: Tone }) {
  const [x2, y2] = [x + w, y + d];
  return (
    <g stroke={tone.edge} strokeOpacity=".55" strokeWidth=".8" strokeLinejoin="round">
      <path d={poly(at(cy, x, y2), at(cy, x2, y2), at(cy, x2, y2, z), at(cy, x, y2, z))} fill={tone.left} />
      <path d={poly(at(cy, x2, y), at(cy, x2, y2), at(cy, x2, y2, z), at(cy, x2, y, z))} fill={tone.right} />
      <path d={poly(at(cy, x, y, z), at(cy, x2, y, z), at(cy, x2, y2, z), at(cy, x, y2, z))} fill={tone.top} />
      {/* Environment reflected in each face */}
      <g stroke="none">
        <path d={poly(at(cy, x, y2), at(cy, x2, y2), at(cy, x2, y2, z), at(cy, x, y2, z))} fill="url(#bm-env-side)" />
        <path d={poly(at(cy, x2, y), at(cy, x2, y2), at(cy, x2, y2, z), at(cy, x2, y, z))} fill="url(#bm-env-side)" />
        <path d={poly(at(cy, x, y, z), at(cy, x2, y, z), at(cy, x2, y2, z), at(cy, x, y2, z))} fill="url(#bm-env-top)" />
      </g>
      {/* Edges facing the light catch a highlight */}
      <path d={`M${at(cy, x, y2, z)}L${at(cy, x2, y2, z)}L${at(cy, x2, y, z)}`} fill="none" stroke="url(#bm-spec)" strokeOpacity="1" strokeWidth="1.3" />
      <path d={`M${at(cy, x2, y2, z)}L${at(cy, x2, y2)}`} stroke="#fff" strokeOpacity=".45" />
    </g>
  );
}

/** Studio light panels mirrored in a plate, with one slow travelling reflection. */
function Reflections({ strength = 1, delay = 0 }: { strength?: number; delay?: number }) {
  return (
    <g
      clipPath="url(#bm-plate)"
      opacity={strength}
      className="transition-opacity delay-700 duration-1000 group-data-[reflections=on]/model:opacity-0"
    >
      <rect x="-104" y="-120" width="62" height="240" fill="url(#bm-softbox)" />
      <rect x="-32" y="-120" width="9" height="240" fill="url(#bm-softbox)" />
      <rect x="-45" y="-120" width="90" height="240" fill="url(#bm-sweep)" className="env-sweep" style={{ animationDelay: `${delay}ms` }} />
    </g>
  );
}

/** Highlight where a plate's rounded front corner catches the key light. */
function CornerGlint({ cy }: { cy: number }) {
  return (
    <>
      <ellipse cx={CX} cy={cy + 92.5} rx="26" ry="5" fill="url(#bm-glint)" />
      <path d={`M${at(cy, 60, HALF)}L${at(cy, 98, HALF)}Q${at(cy, HALF, HALF)} ${at(cy, HALF, 98)}L${at(cy, HALF, 60)}`} fill="none" stroke="url(#bm-spec)" strokeWidth="1.8" strokeLinecap="round" />
    </>
  );
}

function Bolts() {
  return [-1, 1].flatMap((a) =>
    [-1, 1].map((b) => <circle key={`${a}${b}`} cx={a * 106} cy={b * 106} r="3" fill="none" stroke="#fff" strokeOpacity=".4" />),
  );
}

function Label({ y, children, strong = false }: { y: number; children: string; strong?: boolean }) {
  return (
    <>
      <path d={`M${CX + 200} ${y}H452`} stroke={strong ? GREEN : "#fff"} strokeOpacity={strong ? 0.8 : 0.25} />
      <circle cx={CX + 200} cy={y} r="3" fill={strong ? GREEN : "#c8d4c8"} />
      <text x="464" y={y + 7} fontSize="21" fontWeight="500" letterSpacing="-.3" fill={strong ? GREEN : "#f0f5f0"}>
        {children}
      </text>
    </>
  );
}

/** GPU modules (four columns, two rows) and the switch strip between the rows. */
const gpuModule = (c: number, r: number) => ({ x: -101 + c * 52, y: r ? 18 : -90, w: 44, d: 72, z: 11 });
const switchStrip = { x: -101, y: -7, w: 200, d: 14, z: 6 };

/** The node: chassis, eight GPU modules and the switch strip between them. */
function Node() {
  const cy = NODE_Y;
  const gpu = (c: number, r: number) => {
    const box = gpuModule(c, r);
    const { x, y, z } = box;
    return (
      <g key={`${c}-${r}`}>
        <Block cy={cy} {...box} tone={tones.gpu} />
        <g transform={plane(cy - z)}>
          {/* heatsink fins, then the die */}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${x + 5} ${y + 6 + i * 6}h34`} stroke={GREEN} strokeOpacity=".32" />
          ))}
          <rect x={x + 10} y={y + 22} width="24" height="28" rx="3" fill="#0b2415" stroke={GREEN} />
          <rect x={x + 15} y={y + 28} width="14" height="16" rx="1.5" fill={GREEN} fillOpacity=".75" />
        </g>
      </g>
    );
  };

  return (
    <>
      {Array.from({ length: DEPTH / 2 }, (_, i) => DEPTH - i * 2).map((d) => (
        <rect key={d} x={-HALF} y={-HALF} width="240" height="240" rx="22" transform={plane(cy + d)} fill="url(#bm-side)" />
      ))}
      <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" transform={plane(cy + DEPTH)} fill="none" stroke={GREEN} strokeOpacity=".35" />

      {/* Right face: ventilation */}
      {Array.from({ length: 24 }, (_, i) => 94 - i * 8).map((y) => (
        <path key={y} d={`M${at(cy, HALF, y, -10)}L${at(cy, HALF, y, -25)}`} stroke="#04130a" strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* Left face: drive bays with status lights */}
      {Array.from({ length: 6 }, (_, i) => -96 + i * 32).map((x, i) => (
        <g key={x}>
          <path
            d={poly(at(cy, x, HALF, -9), at(cy, x + 28, HALF, -9), at(cy, x + 28, HALF, -26), at(cy, x, HALF, -26))}
            fill="#07170d"
            stroke={GREEN}
            strokeOpacity=".4"
            strokeLinejoin="round"
          />
          <path d={`M${at(cy, x + 5, HALF, -20)}L${at(cy, x + 16, HALF, -20)}`} stroke={GREEN} strokeOpacity=".4" />
          <path
            d={`M${at(cy, x + 22, HALF, -15)}h.01`}
            stroke={MINT}
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-pulse motion-reduce:animate-none"
            style={{ animationDelay: `${i * 310}ms` }}
          />
        </g>
      ))}

      <g transform={plane(cy)}>
        <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" fill="url(#bm-metal)" stroke={GREEN} strokeWidth="1.5" />
        <rect x="-113" y="-113" width="226" height="226" rx="16" fill="none" stroke={GREEN} strokeOpacity=".22" />
        <Reflections strength={0.55} delay={-2400} />
        <Bolts />
        {/* Traces from every GPU to the switch strip */}
        {[0, 1, 2, 3].flatMap((c) =>
          [-8, 0, 8].map((o) => <path key={`${c}${o}`} d={`M${-79 + c * 52 + o} -18V18`} stroke={GREEN} strokeOpacity=".6" />),
        )}
      </g>
      {[0, 1, 2, 3].map((c) => gpu(c, 0))}
      <Block cy={cy} {...switchStrip} tone={tones.link} />
      {[0, 1, 2, 3].map((c) => gpu(c, 1))}
      <CornerGlint cy={cy} />
    </>
  );
}

/** A sheet of glass with etched artwork. */
function Glass({ cy, delay, children }: { cy: number; delay: number; children: ReactNode }) {
  return (
    <>
      <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" transform={plane(cy + 6)} fill="#0a0f0a" fillOpacity=".55" stroke="#fff" strokeOpacity=".18" />
      <g transform={plane(cy)}>
        <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" fill="#0a0f0a" fillOpacity=".5" />
        <rect
          x={-HALF}
          y={-HALF}
          width="240"
          height="240"
          rx="22"
          fill="url(#bm-glass)"
          stroke="url(#bm-rim)"
          strokeWidth="1.4"
        />
        <Bolts />
        {children}
        <Reflections delay={delay} />
      </g>
      <CornerGlint cy={cy} />
    </>
  );
}

/** OS image: a terminal window over a block map. */
function OsArt() {
  return (
    <g fill="none" stroke="#fff" strokeOpacity=".3">
      {Array.from({ length: 6 }, (_, i) => -94 + i * 17).flatMap((p, i) => [
        <rect key={`l${p}`} x={p} y="24" width="12" height="12" rx="2" fill={i % 3 === 1 ? GREEN : "#fff"} fillOpacity={i % 3 === 1 ? 0.35 : 0.05} />,
        <rect key={`m${p}`} x={p} y="41" width="12" height="12" rx="2" fill="#fff" fillOpacity=".05" />,
        <rect key={`r${p}`} x="24" y={p} width="12" height="12" rx="2" fill={i % 3 === 2 ? GREEN : "#fff"} fillOpacity={i % 3 === 2 ? 0.35 : 0.05} />,
        <rect key={`s${p}`} x="41" y={p} width="12" height="12" rx="2" fill="#fff" fillOpacity=".05" />,
      ])}
      <rect x="20" y="20" width="78" height="78" rx="8" fill="#0a0f0a" fillOpacity=".85" stroke={GREEN} strokeOpacity=".8" />
      <path d="M20 36h78" stroke={GREEN} strokeOpacity=".5" />
      {[29, 37, 45].map((x) => (
        <circle key={x} cx={x} cy="28" r="2" fill={MINT} stroke="none" />
      ))}
      <path d="m32 50 12 10-12 10M52 72h20" stroke={MINT} strokeOpacity="1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Drivers: a chip with traces fanning out to the edges. */
function DriverArt() {
  const pins = [32, 41, 50, 59, 68, 77, 86];
  return (
    <g fill="none" stroke={GREEN} strokeOpacity=".5">
      {pins.map((p, i) => {
        const reach = -96 + Math.abs(3 - i) * 16;
        return (
          <g key={p}>
            <path d={`M22 ${p}H${reach}M${p} 22V${reach}`} strokeOpacity=".38" />
            <path d={`M96 ${p}h12M${p} 96v12`} />
            <g fill={MINT} stroke="none">
              <circle cx={reach} cy={p} r="2.6" />
              <circle cx={p} cy={reach} r="2.6" />
            </g>
          </g>
        );
      })}
      <rect x="22" y="22" width="74" height="74" rx="8" fill="#0a0f0a" fillOpacity=".9" strokeOpacity=".9" />
      <rect x="36" y="36" width="46" height="46" rx="5" fill={GREEN} fillOpacity=".12" />
      <rect x="47" y="47" width="24" height="24" rx="3" fill={GREEN} fillOpacity=".55" stroke={MINT} strokeOpacity="1" />
    </g>
  );
}

/** Stack: services as blocks of different heights. */
const services = [
  { x: -88, y: -88, w: 48, d: 48, z: 16 },
  { x: -28, y: -88, w: 48, d: 48, z: 30, live: true },
  { x: 32, y: -88, w: 56, d: 48, z: 12 },
  { x: -88, y: -28, w: 48, d: 48, z: 26 },
  { x: -28, y: -28, w: 48, d: 48, z: 12 },
  { x: 32, y: -28, w: 56, d: 48, z: 22, live: true },
  { x: -88, y: 32, w: 48, d: 56, z: 10 },
  { x: -28, y: 32, w: 48, d: 56, z: 20, live: true },
  { x: 32, y: 32, w: 56, d: 56, z: 10 },
];

function Services({ cy }: { cy: number }) {
  return services.map((s) => (
    <g key={`${s.x},${s.y}`}>
      <Block cy={cy} x={s.x} y={s.y} w={s.w} d={s.d} z={s.z} tone={s.live ? tones.live : tones.glass} />
      <g transform={plane(cy - s.z)} fill="none" stroke={s.live ? "#d9ffe6" : "#fff"} strokeOpacity={s.live ? 0.75 : 0.28} strokeLinecap="round">
        <rect x={s.x + 6} y={s.y + 6} width={s.w - 12} height={s.d - 12} rx="4" />
        <path d={`M${s.x + 14} ${s.y + 17}h${s.w - 28}M${s.x + 14} ${s.y + 25}h${s.w - 34}`} strokeWidth="1.6" />
      </g>
    </g>
  ));
}

const layers = [
  { label: "Your OS image", y: NODE_Y - GAP - 2, art: <OsArt /> },
  { label: "Your drivers", y: NODE_Y - GAP * 2 - 2, art: <DriverArt /> },
  { label: "Your stack", y: NODE_Y - GAP * 3 - 2, art: null },
];

/** The same geometry, handed to the reflection shader. */
const sheets: [number, number, number] = [NODE_Y - layers[0].y, NODE_Y - layers[1].y, NODE_Y - layers[2].y];
const reflectBoxes: ReflectBox[] = [
  ...[0, 1].flatMap((r) => [0, 1, 2, 3].map((c) => gpuModule(c, r))).map(({ z, ...b }) => ({ ...b, z: 0, h: z, live: true })),
  { ...switchStrip, z: 0, h: switchStrip.z },
  ...services.map(({ z, ...b }) => ({ ...b, z: sheets[2], h: z })),
];
const origin: [number, number] = [CX, NODE_Y];

export function BareMetalStack() {
  return (
    <div className="group/model relative mx-auto w-full max-w-[620px]">
      <svg
        viewBox={VIEW.join(" ")}
        shapeRendering="geometricPrecision"
        role="img"
        aria-label="Your stack, your drivers and your OS image sit directly on a dedicated B300 node with eight GPUs"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          {/* Neutral floor, so the shadow has something to fall on */}
          <radialGradient id="bm-floor">
            <stop offset=".35" stopColor="#dfe8df" stopOpacity=".06" />
            <stop offset="1" stopColor="#dfe8df" stopOpacity="0" />
          </radialGradient>
          <filter id="bm-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="bm-blur-tight" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <linearGradient id="bm-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".16" />
            <stop offset="1" stopColor="#fff" stopOpacity=".03" />
          </linearGradient>
          <linearGradient id="bm-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".18" />
            <stop offset="1" stopColor="#fff" stopOpacity=".65" />
          </linearGradient>
          <linearGradient id="bm-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1f3325" />
            <stop offset="1" stopColor="#0f1a12" />
          </linearGradient>
          {/* Left face darker than right, split on the front corner */}
          <linearGradient id="bm-side" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1d5c37" />
            <stop offset=".1" stopColor="#0c2a18" />
            <stop offset=".26" stopColor="#123c23" />
            <stop offset=".42" stopColor="#08190f" />
            <stop offset=".48" stopColor="#2f7d4f" />
            <stop offset=".5" stopColor="#d5ffe4" />
            <stop offset=".525" stopColor="#3b9a62" />
            <stop offset=".6" stopColor="#14502b" />
            <stop offset=".78" stopColor="#1e6d3e" />
            <stop offset=".9" stopColor="#0f3a20" />
            <stop offset="1" stopColor="#3f9d66" />
          </linearGradient>
          {/* Environment: bright sky, dark horizon, soft bounce from the floor */}
          <linearGradient id="bm-env-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".3" />
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
            <stop offset=".75" stopColor="#000" stopOpacity=".16" />
            <stop offset="1" stopColor="#dfffe9" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id="bm-env-top" x1=".1" y1="0" x2=".8" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".42" />
            <stop offset=".38" stopColor="#fff" stopOpacity=".1" />
            <stop offset=".4" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".22" />
          </linearGradient>
          <linearGradient id="bm-spec" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity=".1" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity=".15" />
          </linearGradient>
          <linearGradient id="bm-softbox" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f2fff7" stopOpacity=".26" />
            <stop offset=".75" stopColor="#f2fff7" stopOpacity=".03" />
          </linearGradient>
          <linearGradient id="bm-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".2" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="bm-glint">
            <stop offset="0" stopColor="#fff" stopOpacity=".75" />
            <stop offset=".3" stopColor="#e6fff0" stopOpacity=".22" />
            <stop offset="1" stopColor="#e6fff0" stopOpacity="0" />
          </radialGradient>
          <clipPath id="bm-plate">
            <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" />
          </clipPath>
          </defs>

        <ellipse cx={CX} cy={NODE_Y + DEPTH + 14} rx="300" ry="150" fill="url(#bm-floor)" />
        {/* Cast shadow, then a tighter contact shadow at the base */}
        <g filter="url(#bm-blur)">
          <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" transform={plane(NODE_Y + DEPTH + 20)} fill="#000" fillOpacity=".5" />
        </g>
        <g filter="url(#bm-blur-tight)">
          <rect x={-HALF} y={-HALF} width="240" height="240" rx="22" transform={plane(NODE_Y + DEPTH + 5)} fill="#000" fillOpacity=".55" />
        </g>

        <g data-reveal-group>
          <g>
            <Node />
            <Label y={NODE_Y} strong>
              Your B300 node
            </Label>
          </g>
          {layers.map((l, i) => (
            <g key={l.label}>
              {/* Direct lines from this layer to the one below */}
              {[-199, 199].map((dx) => (
                <g key={dx} stroke={GREEN}>
                  <path d={`M${CX + dx} ${l.y}v${GAP}`} strokeOpacity=".35" />
                  <path
                    d={`M${CX + dx} ${l.y}v${GAP}`}
                    pathLength={1}
                    stroke={MINT}
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="link-pulse"
                    style={{ animationDelay: `${(layers.length - i) * 350}ms` }}
                  />
                </g>
              ))}
              <Glass cy={l.y} delay={i * 700}>{l.art}</Glass>
              {i === layers.length - 1 && <Services cy={l.y} />}
              <Label y={l.y}>{l.label}</Label>
            </g>
          ))}
        </g>
      </svg>
      <StackReflections boxes={reflectBoxes} sheets={sheets} chassisDepth={DEPTH} origin={origin} viewBox={VIEW} />
    </div>
  );
}
