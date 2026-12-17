import { ImageResponse } from "next/og";
export const alt = "LATENT / Anwesha Baidya";
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#101113",
        color: "#f1f0e9",
        fontSize: 92,
        letterSpacing: -4,
      }}
    >
      <div style={{ fontSize: 32, letterSpacing: 2, marginBottom: 54 }}>
        Kolkata · Computer Science
      </div>
      Anwesha Baidya
      <div style={{ color: "#b8a9fa", fontSize: 54, letterSpacing: -2 }}>
        Applied AI & LLM security
      </div>
    </div>,
    size,
  );
}
