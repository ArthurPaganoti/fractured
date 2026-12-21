import { hatchFill, SceneArt } from "@/features/story/scenes/SceneArt";

export function SignalScene() {
  return (
    <SceneArt name="signal" label="Torre de transmissão e roteador enviando sinal para casas">
      <g data-layer="back">
        <path d="M0 470 Q200 380 400 450 T800 430 V600 H0 Z" fill={hatchFill("signal")} />
        <circle cx="640" cy="120" r="60" className="fill-ochre" />
      </g>
      <g data-layer="middle">
        <g data-piece>
          <path d="M300 470 L340 170 L380 470" />
          <path d="M315 400 H365 M323 330 H357 M331 260 H349 M315 400 L357 330 M365 400 L323 330" />
          <circle cx="340" cy="162" r="12" className="fill-crimson" />
        </g>
        <g data-piece>
          <path d="M375 130 A50 50 0 0 1 375 200 M305 130 A50 50 0 0 0 305 200" />
        </g>
        <g data-piece>
          <path d="M398 105 A85 85 0 0 1 398 225 M282 105 A85 85 0 0 0 282 225" />
        </g>
        <g data-piece>
          <path d="M530 380 L515 320 M660 380 L675 320" />
          <rect x="500" y="380" width="190" height="60" rx="10" className="fill-paper" />
          <circle cx="530" cy="410" r="7" className="fill-crimson" stroke="none" />
          <circle cx="555" cy="410" r="7" className="fill-ochre" stroke="none" />
          <circle cx="580" cy="410" r="7" className="fill-crimson" stroke="none" />
        </g>
        <g data-piece>
          <path d="M70 500 V455 L105 425 L140 455 V500 Z" className="fill-paper" />
          <path d="M170 520 V480 L200 455 L230 480 V520 Z" className="fill-crimson" />
        </g>
      </g>
      <g data-layer="front">
        <path d="M500 430 Q330 560 140 480" strokeDasharray="14 16" />
        <rect x="430" y="470" width="18" height="18" className="fill-crimson" data-drift-x="-220" />
        <rect x="470" y="452" width="14" height="14" className="fill-ink" data-drift-x="-180" />
      </g>
    </SceneArt>
  );
}
