import { useId, type CSSProperties } from "react";
import type { EffectId } from "@/lib/friend-decorations";
import type { CardEffectPhase } from "@/lib/card-motion";

// Fixed positions and timings: deterministic across typing/stat updates with zero runtime layout cost.
const VINE_BURST_MOTES = [
  { left: "88%", top: "7%", size: 9, delay: 0.35, dx: "-16px", dy: "18px" },
  { left: "68%", top: "10%", size: 8, delay: 0.6, dx: "-14px", dy: "20px" },
  { left: "94%", top: "24%", size: 10, delay: 0.85, dx: "-8px", dy: "42px" },
  { left: "95%", top: "50%", size: 8, delay: 1.2, dx: "-7px", dy: "36px" },
  { left: "3%", top: "20%", size: 8, delay: 1.0, dx: "8px", dy: "28px" },
  { left: "4%", top: "78%", size: 9, delay: 1.5, dx: "12px", dy: "-16px" },
] as const;

const VINE_IDLE_MOTES = [
  { left: "91%", top: "11%", size: 9, dur: 11, delay: -2.4, dx: "-12px", dy: "-14px", peak: 0.86 },
  { left: "62%", top: "9%", size: 7, dur: 14, delay: -6.1, dx: "10px", dy: "-12px", peak: 0.72 },
  { left: "50%", top: "19%", size: 6, dur: 15, delay: -3.2, dx: "11px", dy: "-10px", peak: 0.65 },
  { left: "95%", top: "39%", size: 8, dur: 12, delay: -4.2, dx: "-6px", dy: "-18px", peak: 0.76 },
  { left: "95%", top: "70%", size: 7, dur: 14.5, delay: -8.5, dx: "-6px", dy: "-20px", peak: 0.72 },
  { left: "3%", top: "28%", size: 8, dur: 13, delay: -3.7, dx: "6px", dy: "-16px", peak: 0.72 },
  { left: "3%", top: "62%", size: 7, dur: 15.5, delay: -9.8, dx: "6px", dy: "-18px", peak: 0.66 },
  { left: "4%", top: "89%", size: 8, dur: 12.5, delay: -5.3, dx: "9px", dy: "-14px", peak: 0.74 },
] as const;

const FIREFLY_SWARM = [
  {
    left: "28%",
    top: "14%",
    size: 9,
    dur: 11,
    delay: -1.4,
    wx: "16px",
    wy: "-12px",
    peak: 0.9,
    depth: "mid",
  },
  {
    left: "69%",
    top: "12%",
    size: 11,
    dur: 12,
    delay: -5.2,
    wx: "-18px",
    wy: "10px",
    peak: 0.94,
    depth: "near",
  },
  {
    left: "54%",
    top: "22%",
    size: 7,
    dur: 14,
    delay: -8.6,
    wx: "14px",
    wy: "-14px",
    peak: 0.74,
    depth: "far",
  },
  {
    left: "92%",
    top: "26%",
    size: 9,
    dur: 11.5,
    delay: -3.1,
    wx: "-10px",
    wy: "-16px",
    peak: 0.84,
    depth: "mid",
  },
  {
    left: "4%",
    top: "44%",
    size: 9,
    dur: 13,
    delay: -6.7,
    wx: "8px",
    wy: "-18px",
    peak: 0.8,
    depth: "mid",
  },
  {
    left: "95%",
    top: "56%",
    size: 9,
    dur: 12.5,
    delay: -2.2,
    wx: "-8px",
    wy: "-18px",
    peak: 0.84,
    depth: "mid",
  },
  {
    left: "5%",
    top: "78%",
    size: 14,
    dur: 17,
    delay: -10.5,
    wx: "10px",
    wy: "-16px",
    peak: 0.44,
    depth: "bokeh",
  },
  {
    left: "93%",
    top: "82%",
    size: 15,
    dur: 19,
    delay: -4.8,
    wx: "-10px",
    wy: "-18px",
    peak: 0.42,
    depth: "bokeh",
  },
  {
    left: "42%",
    top: "8%",
    size: 7,
    dur: 15,
    delay: -9.3,
    wx: "14px",
    wy: "9px",
    peak: 0.72,
    depth: "far",
  },
  {
    left: "84%",
    top: "34%",
    size: 8,
    dur: 13.5,
    delay: -7.1,
    wx: "-12px",
    wy: "-12px",
    peak: 0.78,
    depth: "far",
  },
] as const;

const FIREFLY_ENTRANCE = [
  { left: "4%", top: "86%", size: 9, delay: 0.15, dx: "12px", dy: "-42px" },
  { left: "94%", top: "84%", size: 10, delay: 0.3, dx: "-10px", dy: "-48px" },
  { left: "34%", top: "24%", size: 9, delay: 0.55, dx: "20px", dy: "-16px" },
  { left: "78%", top: "26%", size: 10, delay: 0.7, dx: "-18px", dy: "-20px" },
] as const;

const PETAL_ENTRANCE = [
  { left: "86%", top: "6%", size: 11, delay: 0.15, dx: "-68px", dy: "48px", rot: "-42deg" },
  { left: "72%", top: "8%", size: 9, delay: 0.35, dx: "-82px", dy: "62px", rot: "54deg" },
  { left: "92%", top: "18%", size: 10, delay: 0.55, dx: "-44px", dy: "78px", rot: "-28deg" },
  { left: "94%", top: "34%", size: 9, delay: 0.85, dx: "-26px", dy: "86px", rot: "38deg" },
  { left: "8%", top: "74%", size: 10, delay: 1.05, dx: "54px", dy: "-26px", rot: "-34deg" },
] as const;

const PETAL_SWARM = [
  {
    left: "84%",
    top: "6%",
    size: 11,
    dur: 14,
    delay: -2.5,
    dx: "-62px",
    dy: "110px",
    rot: "-22deg",
    rotEnd: "36deg",
    peak: 0.82,
    edge: "banner",
  },
  {
    left: "64%",
    top: "4%",
    size: 9,
    dur: 16.5,
    delay: -9.1,
    dx: "-58px",
    dy: "96px",
    rot: "14deg",
    rotEnd: "-48deg",
    peak: 0.7,
    edge: "banner",
  },
  {
    left: "93%",
    top: "14%",
    size: 10,
    dur: 15,
    delay: -5.4,
    dx: "-26px",
    dy: "145px",
    rot: "-18deg",
    rotEnd: "42deg",
    peak: 0.78,
    edge: "margin",
  },
  {
    left: "94%",
    top: "42%",
    size: 9,
    dur: 13.5,
    delay: -11.2,
    dx: "-16px",
    dy: "130px",
    rot: "24deg",
    rotEnd: "-32deg",
    peak: 0.72,
    edge: "margin",
  },
  {
    left: "4%",
    top: "20%",
    size: 9,
    dur: 15.5,
    delay: -4.2,
    dx: "16px",
    dy: "135px",
    rot: "-12deg",
    rotEnd: "44deg",
    peak: 0.7,
    edge: "margin",
  },
  {
    left: "5%",
    top: "58%",
    size: 10,
    dur: 17,
    delay: -13.4,
    dx: "20px",
    dy: "115px",
    rot: "18deg",
    rotEnd: "-36deg",
    peak: 0.68,
    edge: "margin",
  },
  {
    left: "46%",
    top: "5%",
    size: 8,
    dur: 18,
    delay: -7.6,
    dx: "-42px",
    dy: "88px",
    rot: "8deg",
    rotEnd: "-54deg",
    peak: 0.62,
    edge: "banner",
  },
  {
    left: "92%",
    top: "70%",
    size: 9,
    dur: 14.5,
    delay: -1.8,
    dx: "-18px",
    dy: "92px",
    rot: "-28deg",
    rotEnd: "28deg",
    peak: 0.68,
    edge: "margin",
  },
] as const;

const PETAL_POLLEN = [
  { left: "89%", top: "12%", size: 7, dur: 11, delay: -2.1, dx: "-14px", dy: "-10px", peak: 0.76 },
  { left: "73%", top: "16%", size: 6, dur: 13.5, delay: -6.4, dx: "-12px", dy: "14px", peak: 0.66 },
  { left: "95%", top: "48%", size: 7, dur: 12.5, delay: -4.9, dx: "-7px", dy: "-16px", peak: 0.68 },
  { left: "3%", top: "36%", size: 6, dur: 14, delay: -8.3, dx: "7px", dy: "-15px", peak: 0.64 },
  { left: "8%", top: "86%", size: 7, dur: 12, delay: -3.5, dx: "12px", dy: "-12px", peak: 0.72 },
] as const;

const GLINT_ENTRANCE = [
  { left: "6%", top: "6%", size: 9, delay: 0.15, dx: "24px", dy: "12px" },
  { left: "94%", top: "6%", size: 10, delay: 0.35, dx: "-22px", dy: "16px" },
  { left: "94%", top: "92%", size: 9, delay: 0.55, dx: "-24px", dy: "-14px" },
  { left: "6%", top: "92%", size: 10, delay: 0.75, dx: "22px", dy: "-16px" },
  { left: "48%", top: "4%", size: 8, delay: 0.95, dx: "18px", dy: "14px" },
  { left: "52%", top: "95%", size: 8, delay: 1.15, dx: "-18px", dy: "-14px" },
] as const;

const GLINT_IDLE_MOTES = [
  { left: "6%", top: "8%", size: 7, dur: 12, delay: -2.2, dx: "10px", dy: "-8px", peak: 0.78 },
  { left: "93%", top: "8%", size: 8, dur: 13.5, delay: -6.8, dx: "-10px", dy: "10px", peak: 0.82 },
  { left: "95%", top: "48%", size: 7, dur: 14.5, delay: -4.1, dx: "-6px", dy: "-16px", peak: 0.68 },
  { left: "4%", top: "54%", size: 7, dur: 15, delay: -9.5, dx: "6px", dy: "-14px", peak: 0.66 },
  { left: "7%", top: "92%", size: 8, dur: 12.5, delay: -3.4, dx: "12px", dy: "-10px", peak: 0.76 },
  { left: "92%", top: "91%", size: 7, dur: 14, delay: -7.9, dx: "-10px", dy: "-10px", peak: 0.74 },
] as const;

function SakuraBlossom({
  cx,
  cy,
  scale = 1,
  rotate = 0,
  delay,
}: {
  cx: number;
  cy: number;
  scale?: number;
  rotate?: number;
  delay: string;
}) {
  return (
    <g
      transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}
      className="card-sakura-blossom-wrap"
    >
      <g className="card-sakura-flower" style={{ "--leaf-delay": delay } as CSSProperties}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg})`}
            d="M0 -1.5 C3 -5.5, 4.6 -10.5, 1.8 -12.6 L0 -10.6 L-1.8 -12.6 C-4.6 -10.5, -3 -5.5, 0 -1.5 Z"
            className="card-sakura-petal-fill"
          />
        ))}
        <circle cx="0" cy="0" r="2.2" className="card-sakura-center" />
        <path
          d="M0 -2.4 V-4.6 M2.2 -0.8 L4.2 -1.4 M1.4 2 L2.6 3.8 M-1.4 2 L-2.6 3.8 M-2.2 -0.8 L-4.2 -1.4"
          className="card-sakura-stamen"
        />
      </g>
    </g>
  );
}

/** GPU-friendly card-level atmospheric effects. Entrance runs on claim; living effects settle into calm idle. */
export function CardEffects({
  effect,
  phase,
  token,
}: {
  effect: EffectId;
  phase: CardEffectPhase;
  token: number;
}) {
  const petalGradId = `kiroku-petal-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  if (effect === "none" || effect === "breath") return null;

  const animated = phase !== "static";

  return (
    <span
      key={token}
      aria-hidden="true"
      className="card-effects"
      data-effect={effect}
      data-phase={phase}
    >
      {effect === "glint" && (
        <>
          <span className="card-glint-aura" />
          {phase === "running" && <span className="card-glint-sheen" />}
          <span className="card-glint-frame">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="card-effect-edge"
              fill="none"
            >
              <rect
                x="0.25"
                y="0.25"
                width="99.5"
                height="99.5"
                rx="3"
                pathLength="100"
                className="card-effect-trace card-glint-trace-a"
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x="0.25"
                y="0.25"
                width="99.5"
                height="99.5"
                rx="3"
                pathLength="100"
                className="card-effect-trace card-glint-trace-b"
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x="0.25"
                y="0.25"
                width="99.5"
                height="99.5"
                rx="3"
                pathLength="100"
                className="card-glint-idle-trace"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {(["tl", "tr", "bl", "br"] as const).map((corner, index) => (
              <svg
                key={corner}
                viewBox="0 0 40 40"
                fill="none"
                className={`card-glint-corner card-glint-corner-${corner}`}
                style={{ "--corner-delay": `${0.35 + index * 0.22}s` } as CSSProperties}
              >
                <path
                  d="M0.7 28 V14.5 Q0.7 0.7 14.5 0.7 H28"
                  className="card-glint-bracket"
                  pathLength="100"
                />
                <path
                  d="M5.8 20 V13.2 Q5.8 5.8 13.2 5.8 H20"
                  className="card-glint-bracket-inner"
                  pathLength="100"
                />
                <path
                  d="M9.5 5.2 L10.6 8.3 L13.7 9.5 L10.6 10.7 L9.5 13.8 L8.4 10.7 L5.3 9.5 L8.4 8.3 Z"
                  className="card-glint-diamond"
                />
                <circle cx="29" cy="0.9" r="1.1" className="card-glint-pin" />
                <circle cx="0.9" cy="29" r="1.1" className="card-glint-pin" />
              </svg>
            ))}
          </span>

          {animated && (
            <>
              {phase === "running" &&
                GLINT_ENTRANCE.map((mote, index) => (
                  <span
                    key={`gl-in-${index}`}
                    className="card-mote card-mote-burst card-mote-amber"
                    style={
                      {
                        left: mote.left,
                        top: mote.top,
                        width: `${mote.size}px`,
                        height: `${mote.size}px`,
                        "--mote-delay": `${mote.delay}s`,
                        "--dx": mote.dx,
                        "--dy": mote.dy,
                      } as CSSProperties
                    }
                  />
                ))}
              {GLINT_IDLE_MOTES.map((mote, index) => (
                <span
                  key={`gl-idle-${index}`}
                  className="card-mote card-mote-idle card-mote-amber"
                  style={
                    {
                      left: mote.left,
                      top: mote.top,
                      width: `${mote.size}px`,
                      height: `${mote.size}px`,
                      "--mote-dur": `${mote.dur}s`,
                      "--mote-delay": `${mote.delay}s`,
                      "--dx": mote.dx,
                      "--dy": mote.dy,
                      "--mote-peak": mote.peak,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          )}
        </>
      )}

      {effect === "vines" && (
        <>
          <span className="card-vine-aura" />

          {/* Upper-right canopy arch framing the moon sky cleanly without crossing the moon face */}
          <svg viewBox="0 0 300 165" fill="none" className="card-vine-svg card-vine-top">
            <path
              d="M297 12 C252 5, 206 11, 162 20 C124 28, 92 24, 60 12"
              className="card-vine-stem-shadow"
              pathLength="100"
            />
            <path
              d="M297 12 C252 5, 206 11, 162 20 C124 28, 92 24, 60 12"
              className="card-vine-stem"
              style={{ "--stem-delay": "0s", "--stem-dur": "1.55s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M289 10 C295 40, 293 78, 286 110 C280 136, 285 151, 293 162"
              className="card-vine-stem"
              style={{ "--stem-delay": "0.18s", "--stem-dur": "1.65s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M178 17 C160 32, 146 47, 128 53 C117 57, 108 51, 104 42"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.45s", "--stem-dur": "1.15s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M128 53 C120 65, 128 76, 139 71 C146 68, 143 59, 135 62"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.85s", "--stem-dur": "0.95s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M289 60 C271 70, 263 87, 274 94 C282 99, 289 89, 282 83"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.95s", "--stem-dur": "1s" } as CSSProperties}
              pathLength="100"
            />

            {/* Hanging rootlets framing left and right of the moon */}
            <g
              className="card-vine-root card-vine-root-a"
              style={{ "--leaf-delay": "0.9s" } as CSSProperties}
            >
              <path
                d="M268 10 C266 23, 263 34, 259 44 M264 25 C269 31, 270 38, 267 45"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="259" cy="45" r="1.5" className="card-vine-bud" />
            </g>
            <g
              className="card-vine-root card-vine-root-b"
              style={{ "--leaf-delay": "1.1s" } as CSSProperties}
            >
              <path
                d="M170 19 C168 32, 164 43, 160 55 M165 34 C170 41, 171 48, 168 54"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="160" cy="56" r="1.5" className="card-vine-bud" />
            </g>
            <g
              className="card-vine-root card-vine-root-c"
              style={{ "--leaf-delay": "1.3s" } as CSSProperties}
            >
              <path
                d="M98 23 C95 33, 91 42, 88 53 M94 37 C100 42, 102 48, 99 54"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="88" cy="54" r="1.4" className="card-vine-bud" />
            </g>
            <g
              className="card-vine-root card-vine-root-d"
              style={{ "--leaf-delay": "1.45s" } as CSSProperties}
            >
              <path
                d="M286 96 C281 110, 277 123, 274 138 M280 117 C285 124, 286 131, 283 137"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="274" cy="139" r="1.5" className="card-vine-bud" />
            </g>

            {/* Tapered ink-wash leaves along the canopy */}
            <g className="card-vine-leaf" style={{ "--leaf-delay": "0.45s" } as CSSProperties}>
              <path d="M244 10 C233 -1, 224 9, 233 17 C239 18, 244 14, 244 10 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "0.7s" } as CSSProperties}>
              <path d="M202 14 C196 1, 182 6, 188 18 C193 20, 199 18, 202 14 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "0.95s" } as CSSProperties}>
              <path d="M154 21 C145 8, 133 15, 140 25 C146 27, 151 25, 154 21 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.2s" } as CSSProperties}>
              <path d="M107 23 C98 11, 86 18, 94 28 C100 30, 105 27, 107 23 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.4s" } as CSSProperties}>
              <path d="M72 16 C62 5, 51 12, 59 21 C64 22, 69 20, 72 16 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "0.8s" } as CSSProperties}>
              <path d="M291 45 C277 37, 272 49, 282 56 C287 55, 290 51, 291 45 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.15s" } as CSSProperties}>
              <path d="M288 84 C275 78, 272 91, 281 96 C286 94, 288 89, 288 84 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.45s" } as CSSProperties}>
              <path d="M282 124 C269 119, 268 132, 277 136 C281 134, 283 129, 282 124 Z" />
            </g>

            <g className="card-vine-bud-group" style={{ "--leaf-delay": "1.5s" } as CSSProperties}>
              <circle cx="59" cy="12" r="2" className="card-vine-bud" />
              <circle cx="135" cy="62" r="1.8" className="card-vine-bud" />
              <circle cx="282" cy="83" r="1.8" className="card-vine-bud" />
              <circle cx="293" cy="162" r="1.9" className="card-vine-bud" />
            </g>
          </svg>

          {/* Upper-left edge runner framing the top-left curve cleanly outside wordmark */}
          <svg viewBox="0 0 110 130" fill="none" className="card-vine-svg card-vine-top-left">
            <path
              d="M50 7 C25 6, 10 16, 7 42 C5 72, 10 100, 6 125"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.25s", "--stem-dur": "1.45s" } as CSSProperties}
              pathLength="100"
            />
            <g
              className="card-vine-root card-vine-root-b"
              style={{ "--leaf-delay": "1.15s" } as CSSProperties}
            >
              <path
                d="M9 64 C13 75, 14 86, 11 98"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="11" cy="99" r="1.4" className="card-vine-bud" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "0.9s" } as CSSProperties}>
              <path d="M10 24 C20 16, 26 26, 17 32 C13 32, 10 28, 10 24 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.25s" } as CSSProperties}>
              <path d="M8 52 C18 46, 22 57, 14 62 C10 61, 8 57, 8 52 Z" />
            </g>
          </svg>

          {/* Left margin trailing runner along outer gutter below avatar */}
          <svg viewBox="0 0 40 200" fill="none" className="card-vine-svg card-vine-edge-left">
            <path
              d="M6 4 C3 46, 9 92, 5 138 C3 166, 7 184, 10 196"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.85s", "--stem-dur": "1.55s" } as CSSProperties}
              pathLength="100"
            />
            <g
              className="card-vine-root card-vine-root-c"
              style={{ "--leaf-delay": "1.55s" } as CSSProperties}
            >
              <path
                d="M7 72 C12 86, 13 99, 10 112"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="10" cy="113" r="1.3" className="card-vine-bud" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.45s" } as CSSProperties}>
              <path d="M6 48 C17 44, 19 55, 11 59 C7 57, 6 53, 6 48 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.75s" } as CSSProperties}>
              <path d="M6 136 C16 132, 18 143, 10 146 C7 144, 6 140, 6 136 Z" />
            </g>
          </svg>

          {/* Right margin trailing runner down the card body */}
          <svg viewBox="0 0 44 220" fill="none" className="card-vine-svg card-vine-edge-right">
            <path
              d="M36 4 C39 48, 33 92, 37 136 C41 168, 35 196, 32 216"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "0.95s", "--stem-dur": "1.55s" } as CSSProperties}
              pathLength="100"
            />
            <g
              className="card-vine-root card-vine-root-a"
              style={{ "--leaf-delay": "1.65s" } as CSSProperties}
            >
              <path
                d="M35 86 C29 101, 27 115, 30 130"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="30" cy="131" r="1.4" className="card-vine-bud" />
            </g>
            <g
              className="card-vine-root card-vine-root-c"
              style={{ "--leaf-delay": "1.9s" } as CSSProperties}
            >
              <path
                d="M36 154 C30 167, 28 180, 31 193"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="31" cy="194" r="1.3" className="card-vine-bud" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.5s" } as CSSProperties}>
              <path d="M36 52 C25 47, 23 59, 31 63 C34 61, 36 57, 36 52 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.8s" } as CSSProperties}>
              <path d="M36 124 C25 118, 22 130, 31 134 C35 132, 36 128, 36 124 Z" />
            </g>
          </svg>

          {/* Bottom-left rim anchor tucked cleanly below footer text */}
          <svg viewBox="0 0 180 120" fill="none" className="card-vine-svg card-vine-bottom-left">
            <path
              d="M6 20 C4 62, 6 98, 24 110 C48 117, 108 113, 166 115"
              className="card-vine-stem"
              style={{ "--stem-delay": "0.6s", "--stem-dur": "1.6s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M15 99 C22 88, 30 85, 34 91 C37 96, 31 102, 26 98"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "1.35s", "--stem-dur": "0.95s" } as CSSProperties}
              pathLength="100"
            />
            <g
              className="card-vine-root card-vine-root-a"
              style={{ "--leaf-delay": "1.65s" } as CSSProperties}
            >
              <path
                d="M8 50 C13 60, 14 70, 11 80"
                className="card-vine-root-stroke"
                pathLength="100"
              />
              <circle cx="11" cy="81" r="1.4" className="card-vine-bud" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.1s" } as CSSProperties}>
              <path d="M7 66 C18 62, 20 73, 12 77 C8 76, 7 71, 7 66 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.45s" } as CSSProperties}>
              <path d="M44 113 C52 104, 62 108, 56 116 C51 117, 46 116, 44 113 Z" />
            </g>
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.75s" } as CSSProperties}>
              <path d="M108 114 C116 105, 126 109, 120 117 C115 117, 110 116, 108 114 Z" />
            </g>
            <g className="card-vine-bud-group" style={{ "--leaf-delay": "1.85s" } as CSSProperties}>
              <circle cx="26" cy="98" r="1.7" className="card-vine-bud" />
              <circle cx="166" cy="115" r="1.8" className="card-vine-bud" />
            </g>
          </svg>

          {/* Bottom-right subtle balancing curl */}
          <svg viewBox="0 0 90 80" fill="none" className="card-vine-svg card-vine-bottom-right">
            <path
              d="M20 75 C54 76, 81 63, 83 30 C84 17, 79 9, 81 4"
              className="card-vine-stem card-vine-stem-thin"
              style={{ "--stem-delay": "1.1s", "--stem-dur": "1.35s" } as CSSProperties}
              pathLength="100"
            />
            <g className="card-vine-leaf" style={{ "--leaf-delay": "1.75s" } as CSSProperties}>
              <path d="M77 56 C64 52, 62 64, 72 67 C76 65, 78 61, 77 56 Z" />
            </g>
            <g className="card-vine-bud-group" style={{ "--leaf-delay": "2s" } as CSSProperties}>
              <circle cx="20" cy="75" r="1.6" className="card-vine-bud" />
            </g>
          </svg>

          {/* Drifting light motes: burst on entrance, calm continuous float while visible */}
          {animated && (
            <>
              {phase === "running" &&
                VINE_BURST_MOTES.map((mote, index) => (
                  <span
                    key={`burst-${index}`}
                    className="card-mote card-mote-burst"
                    style={
                      {
                        left: mote.left,
                        top: mote.top,
                        width: `${mote.size}px`,
                        height: `${mote.size}px`,
                        "--mote-delay": `${mote.delay}s`,
                        "--dx": mote.dx,
                        "--dy": mote.dy,
                      } as CSSProperties
                    }
                  />
                ))}
              {VINE_IDLE_MOTES.map((mote, index) => (
                <span
                  key={`idle-${index}`}
                  className="card-mote card-mote-idle"
                  style={
                    {
                      left: mote.left,
                      top: mote.top,
                      width: `${mote.size}px`,
                      height: `${mote.size}px`,
                      "--mote-dur": `${mote.dur}s`,
                      "--mote-delay": `${mote.delay}s`,
                      "--dx": mote.dx,
                      "--dy": mote.dy,
                      "--mote-peak": mote.peak,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          )}
        </>
      )}

      {effect === "fireflies" && (
        <>
          <span className="card-evening-rim" />
          {animated ? (
            <>
              {phase === "running" &&
                FIREFLY_ENTRANCE.map((mote, index) => (
                  <span
                    key={`ff-in-${index}`}
                    className="card-mote card-mote-burst card-mote-amber"
                    style={
                      {
                        left: mote.left,
                        top: mote.top,
                        width: `${mote.size}px`,
                        height: `${mote.size}px`,
                        "--mote-delay": `${mote.delay}s`,
                        "--dx": mote.dx,
                        "--dy": mote.dy,
                      } as CSSProperties
                    }
                  />
                ))}
              {FIREFLY_SWARM.map((orb, index) => (
                <span
                  key={`ff-${index}`}
                  className={`card-firefly-orb card-firefly-${orb.depth}`}
                  style={
                    {
                      left: orb.left,
                      top: orb.top,
                      width: `${orb.size}px`,
                      height: `${orb.size}px`,
                      "--mote-dur": `${orb.dur}s`,
                      "--mote-delay": `${orb.delay}s`,
                      "--wx": orb.wx,
                      "--wy": orb.wy,
                      "--mote-peak": orb.peak,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          ) : (
            <>
              <span className="card-firefly-static" style={{ left: "12%", top: "24%" }} />
              <span className="card-firefly-static" style={{ left: "86%", top: "18%" }} />
              <span className="card-firefly-static" style={{ left: "90%", top: "82%" }} />
            </>
          )}
        </>
      )}

      {effect === "petals" && (
        <>
          <span className="card-petal-aura" />

          {/* Top-right sakura bough framing the sky cleanly above & beside the moon */}
          <svg viewBox="0 0 280 140" fill="none" className="card-petal-svg card-petal-bough-top">
            <path
              d="M276 14 C236 6, 198 12, 162 24 C132 34, 102 28, 76 15"
              className="card-sakura-branch-shadow"
              pathLength="100"
            />
            <path
              d="M276 14 C236 6, 198 12, 162 24 C132 34, 102 28, 76 15"
              className="card-sakura-branch"
              style={{ "--stem-delay": "0s", "--stem-dur": "1.4s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M268 12 C275 40, 272 72, 265 102"
              className="card-sakura-branch card-sakura-branch-thin"
              style={{ "--stem-delay": "0.22s", "--stem-dur": "1.35s" } as CSSProperties}
              pathLength="100"
            />
            <path
              d="M172 20 C152 34, 138 45, 120 48"
              className="card-sakura-branch card-sakura-branch-thin"
              style={{ "--stem-delay": "0.45s", "--stem-dur": "1.05s" } as CSSProperties}
              pathLength="100"
            />
            <g className="card-sakura-sepals" style={{ "--leaf-delay": "0.85s" } as CSSProperties}>
              <path d="M190 13 C181 2, 173 9, 181 17 Z" />
              <path d="M268 58 C256 54, 255 64, 265 67 Z" />
            </g>
            <SakuraBlossom cx={238} cy={13} scale={0.96} rotate={12} delay="0.55s" />
            <SakuraBlossom cx={162} cy={24} scale={0.86} rotate={-18} delay="0.82s" />
            <SakuraBlossom cx={268} cy={46} scale={0.78} rotate={28} delay="1.05s" />
            <g className="card-sakura-buds" style={{ "--leaf-delay": "1.18s" } as CSSProperties}>
              <ellipse cx="118" cy="48" rx="3.4" ry="2.2" transform="rotate(-22 118 48)" />
              <ellipse cx="75" cy="15" rx="3.8" ry="2.4" transform="rotate(18 75 15)" />
              <ellipse cx="265" cy="103" rx="3.2" ry="2.1" transform="rotate(75 265 103)" />
            </g>
          </svg>

          {/* Bottom-left sakura corner sprig tucked cleanly below card footer */}
          <svg viewBox="0 0 165 110" fill="none" className="card-petal-svg card-petal-bough-bottom">
            <path
              d="M6 26 C4 62, 7 92, 24 102 C48 108, 96 105, 144 106"
              className="card-sakura-branch"
              style={{ "--stem-delay": "0.45s", "--stem-dur": "1.45s" } as CSSProperties}
              pathLength="100"
            />
            <g className="card-sakura-sepals" style={{ "--leaf-delay": "1.2s" } as CSSProperties}>
              <path d="M8 62 C18 57, 20 67, 11 71 Z" />
              <path d="M54 104 C62 96, 71 100, 65 107 Z" />
            </g>
            <SakuraBlossom cx={20} cy={96} scale={0.82} rotate={-16} delay="1.08s" />
            <SakuraBlossom cx={98} cy={104} scale={0.68} rotate={20} delay="1.36s" />
            <g className="card-sakura-buds" style={{ "--leaf-delay": "1.52s" } as CSSProperties}>
              <ellipse cx="145" cy="106" rx="3.2" ry="2.1" />
            </g>
          </svg>

          {/* Shared SVG gradient definition for notched floating sakura petals */}
          <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={petalGradId} x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0.96" />
                <stop offset="52%" stopColor="var(--accent-sakura)" stopOpacity="0.92" />
                <stop offset="100%" stopColor="var(--accent-sakura)" stopOpacity="0.68" />
              </linearGradient>
            </defs>
          </svg>

          {animated ? (
            <>
              {phase === "running" &&
                PETAL_ENTRANCE.map((petal, index) => (
                  <svg
                    key={`pt-in-${index}`}
                    viewBox="0 0 16 18"
                    className="card-sakura-petal card-sakura-petal-burst"
                    style={
                      {
                        left: petal.left,
                        top: petal.top,
                        width: `${petal.size}px`,
                        height: `${Math.round(petal.size * 1.15)}px`,
                        "--mote-delay": `${petal.delay}s`,
                        "--dx": petal.dx,
                        "--dy": petal.dy,
                        "--rot": petal.rot,
                      } as CSSProperties
                    }
                  >
                    <path
                      d="M8 17 C2 12, 1 5, 5.2 1.2 L8 4.2 L10.8 1.2 C15 5, 14 12, 8 17 Z"
                      fill={`url(#${petalGradId})`}
                    />
                  </svg>
                ))}
              {PETAL_SWARM.map((petal, index) => (
                <svg
                  key={`pt-${index}`}
                  viewBox="0 0 16 18"
                  className={`card-sakura-petal card-sakura-petal-drift card-sakura-edge-${petal.edge}`}
                  style={
                    {
                      left: petal.left,
                      top: petal.top,
                      width: `${petal.size}px`,
                      height: `${Math.round(petal.size * 1.15)}px`,
                      "--mote-dur": `${petal.dur}s`,
                      "--mote-delay": `${petal.delay}s`,
                      "--dx": petal.dx,
                      "--dy": petal.dy,
                      "--rot": petal.rot,
                      "--rot-end": petal.rotEnd,
                      "--mote-peak": petal.peak,
                    } as CSSProperties
                  }
                >
                  <path
                    d="M8 17 C2 12, 1 5, 5.2 1.2 L8 4.2 L10.8 1.2 C15 5, 14 12, 8 17 Z"
                    fill={`url(#${petalGradId})`}
                  />
                </svg>
              ))}
              {PETAL_POLLEN.map((mote, index) => (
                <span
                  key={`pt-pol-${index}`}
                  className="card-mote card-mote-idle card-mote-sakura"
                  style={
                    {
                      left: mote.left,
                      top: mote.top,
                      width: `${mote.size}px`,
                      height: `${mote.size}px`,
                      "--mote-dur": `${mote.dur}s`,
                      "--mote-delay": `${mote.delay}s`,
                      "--dx": mote.dx,
                      "--dy": mote.dy,
                      "--mote-peak": mote.peak,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          ) : (
            <>
              <svg
                viewBox="0 0 16 18"
                className="card-sakura-petal card-sakura-petal-static"
                style={{
                  left: "14%",
                  top: "93%",
                  width: "9px",
                  height: "10px",
                  transform: "rotate(-28deg)",
                }}
              >
                <path
                  d="M8 17 C2 12, 1 5, 5.2 1.2 L8 4.2 L10.8 1.2 C15 5, 14 12, 8 17 Z"
                  fill={`url(#${petalGradId})`}
                />
              </svg>
              <svg
                viewBox="0 0 16 18"
                className="card-sakura-petal card-sakura-petal-static"
                style={{
                  left: "88%",
                  top: "17%",
                  width: "8px",
                  height: "9px",
                  transform: "rotate(24deg)",
                }}
              >
                <path
                  d="M8 17 C2 12, 1 5, 5.2 1.2 L8 4.2 L10.8 1.2 C15 5, 14 12, 8 17 Z"
                  fill={`url(#${petalGradId})`}
                />
              </svg>
            </>
          )}
        </>
      )}
    </span>
  );
}

/** Selection thumbnails remain still; replay affects only the single live card. */
export function EffectSample({ effect }: { effect: EffectId }) {
  if (effect === "vines") {
    return (
      <span aria-hidden="true" className="effect-sample effect-sample-art" data-effect={effect}>
        <svg viewBox="0 0 56 44" fill="none" className="size-full">
          <path
            d="M52 6 C38 4, 26 9, 14 14 M50 5 C52 17, 49 28, 46 38 M28 10 C22 17, 25 24, 31 21"
            stroke="var(--accent-moss)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M36 7 C32 1, 26 4, 29 9 Z M21 12 C16 6, 11 10, 15 15 Z M49 21 C43 18, 42 24, 47 26 Z"
            fill="var(--accent-moss)"
            opacity="0.9"
          />
          <circle cx="14" cy="14" r="1.8" fill="var(--primary)" />
          <circle cx="31" cy="21" r="1.5" fill="var(--primary)" opacity="0.85" />
          <circle cx="12" cy="31" r="2.2" fill="var(--primary)" opacity="0.4" />
          <circle cx="42" cy="34" r="1.6" fill="var(--primary)" opacity="0.7" />
        </svg>
      </span>
    );
  }
  if (effect === "fireflies") {
    return (
      <span aria-hidden="true" className="effect-sample effect-sample-art" data-effect={effect}>
        <svg viewBox="0 0 56 44" fill="none" className="size-full">
          <circle cx="16" cy="16" r="5" fill="var(--primary)" opacity="0.18" />
          <circle cx="16" cy="16" r="1.8" fill="var(--foreground)" />
          <circle cx="39" cy="12" r="6" fill="var(--primary)" opacity="0.22" />
          <circle cx="39" cy="12" r="2" fill="var(--primary)" />
          <circle cx="30" cy="27" r="4.5" fill="var(--primary)" opacity="0.18" />
          <circle cx="30" cy="27" r="1.5" fill="var(--foreground)" />
          <circle cx="44" cy="32" r="4" fill="var(--primary)" opacity="0.16" />
          <circle cx="44" cy="32" r="1.3" fill="var(--primary)" />
        </svg>
      </span>
    );
  }
  if (effect === "petals") {
    return (
      <span aria-hidden="true" className="effect-sample effect-sample-art" data-effect={effect}>
        <svg viewBox="0 0 56 44" fill="none" className="size-full">
          <path
            d="M53 6 C41 4, 30 9, 18 14"
            stroke="color-mix(in oklab, var(--accent-sakura) 45%, var(--muted-foreground))"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <g transform="translate(38 11)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                transform={`rotate(${deg})`}
                d="M0 -1 C1.8 -3.5, 2.8 -6, 1 -7.4 L0 -6 L-1 -7.4 C-2.8 -6, -1.8 -3.5, 0 -1 Z"
                fill="var(--accent-sakura)"
                opacity="0.92"
              />
            ))}
            <circle cx="0" cy="0" r="1.3" fill="var(--primary)" />
          </g>
          <path
            d="M22 25 C18 22, 18 18, 21 16 L22.5 18 L24 16 C27 18, 27 22, 22 25 Z"
            fill="var(--accent-sakura)"
            opacity="0.85"
            transform="rotate(-24 22 20)"
          />
          <path
            d="M12 34 C9 32, 9 28, 11.5 27 L12.5 28.5 L13.5 27 C16 28, 16 32, 12 34 Z"
            fill="var(--foreground)"
            opacity="0.72"
            transform="rotate(22 12 30)"
          />
          <circle cx="44" cy="29" r="1.2" fill="var(--accent-sakura)" opacity="0.7" />
        </svg>
      </span>
    );
  }
  if (effect === "glint") {
    return (
      <span aria-hidden="true" className="effect-sample effect-sample-art" data-effect={effect}>
        <svg viewBox="0 0 56 44" fill="none" className="size-full">
          <rect
            x="4"
            y="4"
            width="48"
            height="36"
            rx="5"
            stroke="var(--primary)"
            strokeWidth="0.9"
            opacity="0.35"
          />
          <path
            d="M4 15 V9 Q4 4 9 4 H16 M40 4 H47 Q52 4 52 9 V15 M52 29 V35 Q52 40 47 40 H40 M16 40 H9 Q4 40 4 35 V29"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12 10 L13 13 L16 14 L13 15 L12 18 L11 15 L8 14 L11 13 Z"
            fill="var(--foreground)"
            opacity="0.9"
          />
          <path
            d="M43 27 L43.8 29.2 L46 30 L43.8 30.8 L43 33 L42.2 30.8 L40 30 L42.2 29.2 Z"
            fill="var(--primary)"
            opacity="0.88"
          />
        </svg>
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="effect-sample" data-effect={effect}>
      {effect === "none" ? "記" : "◯"}
    </span>
  );
}
