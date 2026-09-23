import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F7F6F2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 18, height: 18 }}>
          <div style={{ width: 11, height: 2, background: "#111111" }} />
          <div style={{ display: "flex", flex: 1 }}>
            <div style={{ width: 2, background: "#111111" }} />
          </div>
          <div style={{ height: 2, background: "#111111" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
