import { hatchFill, SceneArt } from "@/features/story/scenes/SceneArt";

const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export function ShieldScene() {
  return (
    <SceneArt name="shield" label="Escudo com cadeado, documentos revisados e lupa">
      <g data-layer="back">
        {rayAngles.map((angle) => (
          <path
            key={angle}
            d="M400 300 L400 20"
            transform={`rotate(${angle} 400 300)`}
            strokeWidth={4}
            strokeDasharray="8 14"
          />
        ))}
      </g>
      <g data-layer="middle">
        <g data-piece>
          <path
            d="M400 110 L560 170 V300 Q560 420 400 490 Q240 420 240 300 V170 Z"
            className="fill-paper"
          />
          <path d="M400 110 V490 Q240 420 240 300 V170 Z" fill={hatchFill("shield")} />
        </g>
        <g data-piece>
          <path d="M370 280 V250 A30 30 0 0 1 430 250 V280" strokeWidth={10} />
          <rect x="350" y="278" width="100" height="80" rx="10" className="fill-crimson" />
          <circle cx="400" cy="310" r="10" className="fill-paper" />
          <path d="M400 318 V338" strokeWidth={8} />
        </g>
        <g data-piece>
          <g transform="rotate(-8 150 280)">
            <rect x="90" y="200" width="120" height="160" className="fill-paper" />
            <path d="M110 235 H190 M110 265 H190 M110 295 H160" strokeWidth={4} />
            <path d="M120 330 L140 348 L180 310" className="text-crimson" strokeWidth={8} />
          </g>
        </g>
        <g data-piece>
          <circle cx="640" cy="260" r="55" className="fill-paper" />
          <path d="M600 240 A40 40 0 0 1 640 210" strokeWidth={4} />
          <path d="M680 300 L740 370" strokeWidth={18} />
        </g>
      </g>
      <g data-layer="front">
        <g data-piece transform="rotate(-12 600 470)">
          <rect x="540" y="440" width="130" height="56" className="fill-crimson" />
          <text
            x="605"
            y="480"
            textAnchor="middle"
            className="fill-paper font-display text-[32px]"
            stroke="none"
          >
            LGPD
          </text>
        </g>
      </g>
    </SceneArt>
  );
}
