import { ImageResponse } from "next/og";

export const openGraphSize = { width: 1200, height: 630 };
export const openGraphContentType = "image/png";

export function createOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#f9faf8",
          color: "#151916",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px 78px",
          width: "100%",
        }}
      >
        <div style={{ color: "#216b5d", display: "flex", fontSize: 24, letterSpacing: "0.08em" }}>
          COMPUTER SCIENCE @ UFAM
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 600, letterSpacing: "-0.05em" }}>
            Miguel Moraes
          </div>
          <div style={{ color: "#515a54", display: "flex", fontSize: 31, marginTop: 24 }}>
            Software Engineering · Android Security · Cybersecurity · AI
          </div>
        </div>
        <div style={{ alignItems: "center", display: "flex", fontSize: 23, justifyContent: "space-between" }}>
          <span>Manaus, Amazonas — Brazil</span>
          <span style={{ color: "#216b5d" }}>miguel.</span>
        </div>
      </div>
    ),
    openGraphSize,
  );
}
