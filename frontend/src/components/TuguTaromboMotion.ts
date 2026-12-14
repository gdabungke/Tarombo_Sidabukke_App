/**
 * FUNGSI KODE: components/TuguTaromboMotion.ts
 * Komponen SVG Inline Tugu Monumen Ornamen Gorga Batak (Tiga Bolit)
 * Ringan untuk GPU: animasi opsional, tanpa filter feDropShadow berat secara default.
 */
import { prefersReducedMotion } from "../motion.js";

export interface TuguTaromboMotionOptions {
  width?: number | string;
  height?: number | string;
  mode?: "reveal" | "idle" | "both" | "static";
  glow?: boolean;
  replayOnClick?: boolean;
  className?: string;
}

let tuguInstanceSeq = 0;

export function createTuguTaromboMotion(options: TuguTaromboMotionOptions = {}): HTMLElement {
  const {
    width = "100%",
    height = "auto",
    mode = "both",
    glow = false,
    replayOnClick = true,
    className = ""
  } = options;

  const reduceMotion = prefersReducedMotion();
  const isReveal = !reduceMotion && (mode === "reveal" || mode === "both");
  const isIdle = !reduceMotion && (mode === "idle" || mode === "both");

  const wrapper = document.createElement("div");
  wrapper.className = `tarombo-tugu-wrapper ${replayOnClick ? "cursor-pointer" : ""} ${className}`.trim();
  if (replayOnClick) {
    wrapper.title = "Klik laho mangulahi animasi";
    wrapper.setAttribute("role", "button");
    wrapper.setAttribute("tabindex", "0");
    wrapper.setAttribute("aria-label", "Putar ulang animasi Tugu Tarombo");
  }
  wrapper.style.width = typeof width === "number" ? `${width}px` : width;
  wrapper.style.height = typeof height === "number" ? `${height}px` : height;
  wrapper.style.maxWidth = "100%";
  wrapper.style.overflow = "hidden";
  wrapper.style.display = "inline-flex";
  wrapper.style.alignItems = "center";
  wrapper.style.justifyContent = "center";
  wrapper.style.background = "transparent";
  wrapper.style.userSelect = "none";
  if (replayOnClick) {
    wrapper.style.cursor = "pointer";
  }

  const renderSvg = () => {
    const uid = `tg${++tuguInstanceSeq}`;
    const redGradId = `${uid}-redGrad`;
    const darkGradId = `${uid}-darkGrad`;
    const glowId = `${uid}-softGlow`;
    const pillarId = `${uid}-pillar-gorga`;
    const baseId = `${uid}-base-gorga`;
    const railId = `${uid}-railing`;

    wrapper.innerHTML = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 720"
        width="100%"
        height="100%"
        role="img"
        aria-label="Tugu Tarombo Ornamen Gorga Batak"
        style="max-width: 100%; max-height: 100%; display: block; overflow: visible; background: transparent;"
      >
        <defs>
          <style>
            .${uid}-black { fill: #181A1C; }
            .${uid}-ink { fill: url(#${darkGradId}); transition: fill 0.25s ease; }
            .${uid}-red { fill: #B81D24; }
            .${uid}-white { fill: #F4F5F6; }
            .${uid}-ink-contrast { fill: #F4F5F6; }
            .${uid}-stroke-crown { fill: none; stroke: #F4F5F6; }
            .${uid}-silver { fill: #D2D5D9; }
            body[data-theme="dark"] .${uid}-ink { fill: #F4F5F6; }
            body[data-theme="dark"] .${uid}-ink-contrast { fill: #181A1C; }
            body[data-theme="dark"] .${uid}-stroke-crown { stroke: #181A1C; }
            .${uid}-stroke-white {
              fill: none;
              stroke: #F4F5F6;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            .${uid}-stroke-dark {
              fill: none;
              stroke: #181A1C;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            .${uid}-reveal-base {
              opacity: ${isReveal ? 0 : 1};
              transform: ${isReveal ? "translateY(20px)" : "translateY(0)"};
              animation: ${isReveal ? "taromboFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards" : "none"};
            }
            .${uid}-reveal-pillar {
              opacity: ${isReveal ? 0 : 1};
              transform: ${isReveal ? "translateY(24px)" : "translateY(0)"};
              animation: ${isReveal ? "taromboFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.16s forwards" : "none"};
            }
            .${uid}-reveal-crown {
              opacity: ${isReveal ? 0 : 1};
              transform: ${isReveal ? "translateY(-18px)" : "translateY(0)"};
              animation: ${isReveal ? "taromboFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.32s forwards" : "none"};
            }
            .${uid}-draw-gorga {
              stroke-dasharray: 650;
              stroke-dashoffset: ${isReveal ? 650 : 0};
              animation: ${isReveal ? "taromboDrawLine 1.1s ease-out 0.4s forwards" : "none"};
            }
            .${uid}-idle-float {
              animation: ${isIdle ? "taromboFloat 4.6s ease-in-out 1.2s infinite" : "none"};
            }
            .${uid}-bindu-pulse {
              transform-origin: 500px 550px;
              animation: ${isIdle ? "taromboPulse 3.2s ease-in-out 1.4s infinite" : "none"};
            }
            @keyframes taromboFadeUp {
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes taromboDrawLine {
              to { stroke-dashoffset: 0; }
            }
            @keyframes taromboFloat {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-6px); }
            }
            @keyframes taromboPulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.1); }
            }
          </style>

          <linearGradient id="${redGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#D1262E" />
            <stop offset="100%" stop-color="#941319" />
          </linearGradient>

          <linearGradient id="${darkGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#23262A" />
            <stop offset="100%" stop-color="#111214" />
          </linearGradient>

          ${
            glow && !isIdle
              ? `<filter id="${glowId}" x="-15%" y="-15%" width="130%" height="130%">
                   <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#B81D24" flood-opacity="0.18" />
                 </filter>`
              : ""
          }

          <g id="${pillarId}">
            <polygon points="15,178 66,178 112,452 38,452" class="${uid}-white" />
            <polygon points="19,183 62,183 106,447 42,447" fill="url(#${redGradId})" />
            <path
              d="M 38,194 C 54,192 58,208 46,214 C 36,219 30,209 37,203 C 42,199 47,204 44,208 M 46,214 C 26,222 25,244 46,252 C 62,258 68,242 56,235 C 48,230 41,238 47,244 M 46,252 C 70,262 72,290 48,300 C 32,307 26,288 40,280 C 49,275 56,284 49,291 M 48,300 C 28,312 30,344 58,354 C 78,361 84,338 68,330 C 57,324 50,335 58,342 M 58,354 C 86,366 90,400 62,412 C 44,420 36,398 53,390 C 64,385 72,396 63,403"
              class="${uid}-stroke-white ${uid}-draw-gorga"
              stroke-width="5.5"
            />
            <path
              d="M 38,194 C 54,192 58,208 46,214 C 36,219 30,209 37,203 C 42,199 47,204 44,208 M 46,214 C 26,222 25,244 46,252 C 62,258 68,242 56,235 C 48,230 41,238 47,244 M 46,252 C 70,262 72,290 48,300 C 32,307 26,288 40,280 C 49,275 56,284 49,291 M 48,300 C 28,312 30,344 58,354 C 78,361 84,338 68,330 C 57,324 50,335 58,342 M 58,354 C 86,366 90,400 62,412 C 44,420 36,398 53,390 C 64,385 72,396 63,403"
              class="${uid}-stroke-dark ${uid}-draw-gorga"
              stroke-width="2.8"
            />
            <polygon points="24,225 32,233 25,241" class="${uid}-white" />
            <polygon points="64,264 73,273 66,282" class="${uid}-white" />
            <polygon points="31,316 40,326 33,335" class="${uid}-white" />
            <polygon points="82,368 92,379 84,389" class="${uid}-white" />
          </g>

          <g id="${baseId}">
            <path
              d="M 0,506 L 155,506 C 195,506 225,532 275,532 L 368,532 L 354,594 L 0,594 Z"
              class="${uid}-white"
            />
            <path
              d="M 0,511 L 153,511 C 192,511 222,537 273,537 L 361,537 L 349,589 L 0,589 Z"
              fill="url(#${redGradId})"
            />
            <path
              d="M 22,552 C 24,524 66,520 82,546 C 94,565 76,584 56,578 C 41,574 39,556 52,550 M 82,546 C 102,576 142,576 164,548 C 182,526 218,526 234,552 C 246,572 228,586 210,580 M 234,552 C 254,580 288,580 314,558 C 332,543 352,550 346,568"
              class="${uid}-stroke-white ${uid}-draw-gorga"
              stroke-width="8"
            />
            <path
              d="M 22,552 C 24,524 66,520 82,546 C 94,565 76,584 56,578 C 41,574 39,556 52,550 M 82,546 C 102,576 142,576 164,548 C 182,526 218,526 234,552 C 246,572 228,586 210,580 M 234,552 C 254,580 288,580 314,558 C 332,543 352,550 346,568"
              class="${uid}-stroke-dark ${uid}-draw-gorga"
              stroke-width="4"
            />
            <polygon points="88,578 100,566 108,578" class="${uid}-white" />
            <polygon points="168,578 180,566 188,578" class="${uid}-white" />
            <polygon points="274,580 294,568 302,580" class="${uid}-white" />
          </g>
        </defs>

        <g class="${uid}-idle-float" ${glow && !isIdle ? `filter="url(#${glowId})"` : ""}>
          <g class="${uid}-reveal-base">
            <g id="${railId}">
              <rect x="166" y="472" width="16" height="44" rx="4" class="${uid}-ink" />
              <rect x="242" y="464" width="16" height="52" rx="4" class="${uid}-ink" />
              <rect x="318" y="456" width="16" height="60" rx="4" class="${uid}-ink" />
              <polygon points="182,477 242,470 242,476 182,483" class="${uid}-ink" />
              <polygon points="182,491 242,484 242,490 182,497" class="${uid}-ink" />
              <polygon points="258,469 318,462 318,468 258,475" class="${uid}-ink" />
              <polygon points="258,483 318,476 318,482 258,489" class="${uid}-ink" />
            </g>
            <use href="#${railId}" transform="translate(1000,0) scale(-1,1)" />

            <path
              d="M 342,502 L 658,502 C 700,502 732,528 784,528 L 882,528 L 864,600 L 136,600 L 118,528 L 216,528 C 268,528 300,502 342,502 Z"
              class="${uid}-ink"
            />
            <rect x="116" y="604" width="768" height="14" class="${uid}-ink" />
            <polygon points="96,622 256,622 224,660 66,660" class="${uid}-ink" />
            <polygon points="278,622 722,622 754,660 246,660" class="${uid}-ink" />
            <polygon points="744,622 904,622 934,660 776,660" class="${uid}-ink" />
            <polygon points="256,622 278,622 246,660 224,660" class="${uid}-silver" />
            <polygon points="722,622 744,622 776,660 754,660" class="${uid}-silver" />

            <use href="#${baseId}" transform="translate(500,0)" />
            <use href="#${baseId}" transform="translate(500,0) scale(-1,1)" />

            <g class="${uid}-bindu-pulse">
              <circle cx="500" cy="550" r="17" class="${uid}-white" />
              <circle cx="500" cy="550" r="12" class="${uid}-red" />
              <circle cx="500" cy="550" r="6" class="${uid}-white" />
            </g>
          </g>

          <g class="${uid}-reveal-pillar">
            <polygon points="426,174 494,174 490,400 456,458 378,458" class="${uid}-ink" />
            <polygon points="574,174 506,174 510,400 544,458 622,458" class="${uid}-ink" />
            <polygon points="494,174 506,174 510,400 500,388 490,400" class="${uid}-ink-contrast" />

            <polygon points="500,394 416,506 584,506" class="${uid}-white" />
            <polygon points="500,406 485,427 515,427" class="${uid}-red" />
            <polygon points="481,433 519,433 531,449 469,449" class="${uid}-red" />
            <polygon points="465,455 535,455 547,471 453,471" class="${uid}-red" />
            <polygon points="449,477 551,477 563,493 437,493" class="${uid}-red" />
            <polygon points="433,499 567,499 576,506 424,506" class="${uid}-red" />

            <use href="#${pillarId}" transform="translate(500,0)" />
            <use href="#${pillarId}" transform="translate(500,0) scale(-1,1)" />
          </g>

          <g class="${uid}-reveal-crown">
            <polygon points="500,36 410,92 590,92" class="${uid}-ink" />
            <polygon points="500,48 495,74 505,74" class="${uid}-ink-contrast" />
            <path
              d="M 416,86 L 584,86 L 584,106 L 606,118 L 606,154 L 574,176 L 426,176 L 394,154 L 394,118 L 416,106 Z"
              class="${uid}-ink"
            />
            <polyline
              points="442,74 442,92 558,92 558,74"
              class="${uid}-stroke-crown"
              stroke-width="3"
            />
            <polygon
              points="436,84 448,84 448,96 552,96 552,84 564,84 560,112 512,112 500,124 488,112 440,112"
              class="${uid}-red"
            />
            <polyline
              points="396,152 428,132 572,132 604,152"
              class="${uid}-stroke-crown"
              stroke-width="2.5"
            />
          </g>
        </g>
      </svg>
    `;
  };

  renderSvg();

  if (replayOnClick) {
    wrapper.addEventListener("click", (e) => {
      e.stopPropagation();
      renderSvg();
    });
    wrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        renderSvg();
      }
    });
  }

  return wrapper;
}

export function mountTuguTaromboMotion(
  target: string | HTMLElement,
  options: TuguTaromboMotionOptions = {}
): HTMLElement | null {
  const host = typeof target === "string" ? document.getElementById(target) : target;
  if (!host) return null;
  host.innerHTML = "";
  const node = createTuguTaromboMotion(options);
  host.appendChild(node);
  return node;
}
