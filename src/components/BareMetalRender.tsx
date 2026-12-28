import Image from "next/image";
import render from "../../public/images/bare-metal-stack.webp";

/**
 * Studio render of the bare-metal stack, in the same black-and-gold finish as
 * the hero GPU. The SVG around it only adds the floor, labels and light pulses,
 * and shares the render's coordinates: the image fills x 8-422, y 4-516.
 */
const VIEW = { x: -8, y: -4, w: 648, h: 566 };
const IMAGE = { x: 8, y: 4, w: 414, h: 512 };
const CX = 215;
const EDGE = 199;

const levels = [
  { label: "Your stack", y: 106 },
  { label: "Your drivers", y: 198 },
  { label: "Your OS image", y: 290 },
  { label: "Your B300 node", y: 384, node: true },
];

const viewBox = `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`;
const pct = (n: number) => `${(n * 100).toFixed(3)}%`;
const plate = (y: number) => `matrix(.866 .42 -.866 .42 ${CX} ${y})`;

export function BareMetalRender() {
  return (
    <div data-reveal className="relative mx-auto w-full max-w-[620px]">
      {/* Floor and shadow */}
      <svg viewBox={viewBox} aria-hidden className="block h-auto w-full overflow-visible">
        <defs>
          <radialGradient id="bmr-floor">
            <stop offset=".35" stopColor="#dfe8df" stopOpacity=".06" />
            <stop offset="1" stopColor="#dfe8df" stopOpacity="0" />
          </radialGradient>
          <filter id="bmr-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <ellipse cx={CX} cy="432" rx="300" ry="150" fill="url(#bmr-floor)" />
        <g filter="url(#bmr-blur)">
          <rect x="-120" y="-120" width="240" height="240" rx="22" transform={plate(434)} fill="#000" fillOpacity=".6" />
        </g>
      </svg>

      <Image
        src={render}
        alt="Three glass layers, your stack, your drivers and your OS image, sitting directly on a dedicated B300 node with eight GPUs"
        sizes="(min-width: 640px) 396px, 60vw"
        className="absolute h-auto"
        style={{
          left: pct((IMAGE.x - VIEW.x) / VIEW.w),
          top: pct((IMAGE.y - VIEW.y) / VIEW.h),
          width: pct(IMAGE.w / VIEW.w),
        }}
      />

      {/* Labels and light travelling down to the hardware */}
      <svg viewBox={viewBox} aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
        {levels.slice(0, -1).flatMap((l, i) =>
          [-EDGE, EDGE].map((dx) => {
            const d = `M${CX + dx} ${l.y}V${levels[i + 1].y}`;
            return (
              <g key={`${l.label}${dx}`} stroke="#2dff7a">
                <path d={d} strokeOpacity=".3" />
                <path
                  d={d}
                  pathLength={1}
                  stroke="#7dffae"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="link-pulse"
                  style={{ animationDelay: `${(i + 1) * 350}ms` }}
                />
              </g>
            );
          }),
        )}
        {levels.map((l) => (
          <g key={l.label}>
            <path d={`M${CX + EDGE} ${l.y}H452`} stroke={l.node ? "#2dff7a" : "#fff"} strokeOpacity={l.node ? 0.8 : 0.25} />
            <circle cx={CX + EDGE} cy={l.y} r="3" fill={l.node ? "#2dff7a" : "#c8d4c8"} />
            <text x="464" y={l.y + 7} fontSize="21" fontWeight="500" letterSpacing="-.3" fill={l.node ? "#2dff7a" : "#f0f5f0"}>
              {l.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
