import { hatchFill, SceneArt } from "@/features/story/scenes/SceneArt";

const slotPositions = [145, 205, 265, 325, 385];

export function ServerScene() {
  return (
    <SceneArt name="server" label="Rack de servidores, controle de videogame e fila de mensagens">
      <g data-layer="back">
        <rect x="200" y="80" width="420" height="440" fill={hatchFill("server")} stroke="none" />
        <path d="M40 520 H760" />
      </g>
      <g data-layer="middle">
        <g data-piece>
          <rect x="300" y="120" width="200" height="350" rx="6" className="fill-ink" />
          {slotPositions.map((position) => (
            <g key={position}>
              <rect x="320" y={position} width="160" height="40" className="fill-paper" />
              <circle cx="455" cy={position + 20} r="7" className="fill-crimson" stroke="none" />
              <path d={`M335 ${position + 20} H400`} strokeWidth={4} />
            </g>
          ))}
        </g>
        <g data-piece>
          <rect x="560" y="360" width="180" height="84" rx="42" className="fill-paper" />
          <path d="M600 402 H640 M620 382 V422" strokeWidth={8} />
          <circle cx="685" cy="390" r="9" className="fill-crimson" />
          <circle cx="708" cy="412" r="9" className="fill-ochre" />
        </g>
        <g data-piece>
          <rect x="70" y="150" width="180" height="90" rx="16" className="fill-paper" />
          <path d="M120 240 L110 280 L160 240" className="fill-paper" />
          <circle cx="125" cy="195" r="7" className="fill-ink" stroke="none" />
          <circle cx="160" cy="195" r="7" className="fill-ink" stroke="none" />
          <circle cx="195" cy="195" r="7" className="fill-ink" stroke="none" />
        </g>
      </g>
      <g data-layer="front">
        <rect x="60" y="480" width="40" height="28" className="fill-crimson" data-drift-x="160" />
        <rect x="120" y="480" width="40" height="28" className="fill-ochre" data-drift-x="160" />
        <rect x="180" y="480" width="40" height="28" className="fill-paper" data-drift-x="160" />
        <path d="M240 494 H290 M275 480 L290 494 L275 508" />
      </g>
    </SceneArt>
  );
}
