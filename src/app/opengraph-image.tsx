import { ImageResponse } from "next/og";

export const alt = "Arthur Paganoti, desenvolvedor backend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 48,
        backgroundColor: "#f2f2f0",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: 64,
          border: "8px solid #121212",
          boxShadow: "14px 14px 0 #121212",
          backgroundColor: "#f2f2f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 22px",
            border: "5px solid #121212",
            backgroundColor: "#c0221e",
            color: "#f2f2f0",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Morrinhos, Goiás, Brasil
        </div>
        <div style={{ display: "flex", fontSize: 112, lineHeight: 0.95, color: "#121212" }}>
          ARTHUR PAGANOTI
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#121212" }}>
          Desenvolvedor Backend · Java · Spring Boot · Kafka
        </div>
      </div>
    </div>,
    size,
  );
}
