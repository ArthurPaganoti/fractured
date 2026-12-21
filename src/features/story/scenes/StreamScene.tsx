import { hatchFill, SceneArt } from "@/features/story/scenes/SceneArt";

type ServiceNode = {
  centerX: number;
  centerY: number;
  className: string;
};

const serviceNodes: ServiceNode[] = [
  { centerX: 420, centerY: 200, className: "fill-crimson" },
  { centerX: 560, centerY: 130, className: "fill-paper" },
  { centerX: 590, centerY: 290, className: "fill-ink" },
  { centerX: 440, centerY: 340, className: "fill-paper" },
  { centerX: 700, centerY: 210, className: "fill-ochre" },
];

const connections = [
  [0, 1],
  [0, 3],
  [1, 2],
  [2, 3],
  [1, 4],
  [2, 4],
] as const;

const messagePositions = [40, 140, 240, 340, 440, 540, 640, 740];

function hexagonPoints(centerX: number, centerY: number, radius: number) {
  return [0, 1, 2, 3, 4, 5]
    .map((corner) => {
      const angle = (Math.PI / 3) * corner + Math.PI / 6;
      return `${centerX + radius * Math.cos(angle)},${centerY + radius * Math.sin(angle)}`;
    })
    .join(" ");
}

export function StreamScene() {
  return (
    <SceneArt
      name="stream"
      label="Gateway, microsserviços conectados e fluxo contínuo de mensagens"
    >
      <g data-layer="back">
        <rect x="0" y="430" width="800" height="70" fill={hatchFill("stream")} />
      </g>
      <g data-layer="middle">
        <g data-piece>
          <path d="M80 470 V260 A90 90 0 0 1 260 260 V470" strokeWidth={10} />
          <path d="M120 470 V270 A50 50 0 0 1 220 270 V470" />
        </g>
        <g data-piece>
          {connections.map(([from, to]) => {
            const start = serviceNodes[from];
            const end = serviceNodes[to];
            return start && end ? (
              <path
                key={`${from}-${to}`}
                d={`M${start.centerX} ${start.centerY} L${end.centerX} ${end.centerY}`}
                strokeWidth={4}
              />
            ) : undefined;
          })}
          <path d="M260 300 L420 200" strokeDasharray="12 12" />
        </g>
        {serviceNodes.map((node) => (
          <polygon
            key={`${node.centerX}-${node.centerY}`}
            points={hexagonPoints(node.centerX, node.centerY, 46)}
            className={node.className}
            data-piece
          />
        ))}
      </g>
      <g data-layer="front">
        {messagePositions.map((position, index) => (
          <rect
            key={position}
            x={position}
            y="448"
            width="56"
            height="34"
            className={index % 2 === 0 ? "fill-paper" : "fill-crimson"}
            data-drift-x="-200"
          />
        ))}
      </g>
    </SceneArt>
  );
}
