import { hatchFill, SceneArt } from "@/features/story/scenes/SceneArt";

export function OriginScene() {
  return (
    <SceneArt name="origin" label="Notebook com código, livros e luminária sobre uma mesa">
      <g data-layer="back">
        <circle cx="560" cy="220" r="170" fill={hatchFill("origin")} />
        <path d="M40 470 H760" />
        <path d="M560 20 V50 M760 220 H730 M700 80 L680 100" />
      </g>
      <g data-layer="middle">
        <g data-piece>
          <rect x="80" y="440" width="640" height="24" className="fill-paper" />
          <path d="M120 464 V560 M680 464 V560" />
        </g>
        <g data-piece>
          <rect x="250" y="270" width="250" height="170" rx="8" className="fill-ink" />
          <path d="M210 452 L230 440 H520 L540 452 Z" className="fill-paper" />
          <rect x="275" y="295" width="120" height="12" className="fill-paper" stroke="none" />
          <rect x="295" y="320" width="160" height="12" className="fill-crimson" stroke="none" />
          <rect x="295" y="345" width="90" height="12" className="fill-paper" stroke="none" />
          <rect x="275" y="370" width="140" height="12" className="fill-ochre" stroke="none" />
          <rect x="275" y="395" width="60" height="12" className="fill-paper" stroke="none" />
        </g>
        <g data-piece>
          <rect x="560" y="400" width="130" height="40" className="fill-crimson" />
          <rect x="575" y="365" width="110" height="35" className="fill-paper" />
          <rect x="565" y="335" width="120" height="30" className="fill-ochre" />
        </g>
        <g data-piece>
          <path d="M150 440 L130 330 L200 290" />
          <path d="M175 278 L245 300 L222 334 L165 306 Z" className="fill-crimson" />
          <path d="M120 440 H185" strokeWidth={10} />
        </g>
      </g>
      <g data-layer="front">
        <circle cx="90" cy="160" r="10" className="fill-ink" stroke="none" data-piece />
        <circle cx="130" cy="120" r="5" className="fill-ink" stroke="none" data-piece />
        <path d="M600 520 Q680 500 760 530" className="text-crimson" strokeWidth={10} data-piece />
      </g>
    </SceneArt>
  );
}
