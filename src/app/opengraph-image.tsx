import { ImageResponse } from "next/og";

export const alt = "blankpage — make what's next";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F7F6F2",
          color: "#111111",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: "0.14em" }}>
          BLANKPAGE / INDEPENDENT DIGITAL STUDIO
        </div>
        <div style={{ display: "flex", fontSize: 108, lineHeight: 0.92, letterSpacing: "-0.05em" }}>
          What should we make?
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#2457FF" }}>possibility.</div>
      </div>
    ),
    { ...size },
  );
}
