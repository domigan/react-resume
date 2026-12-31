import { ImageResponse } from "next/og";

export const alt = "Colin Baillie, software engineer and music producer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#103c4c", color: "#e5f7ef" }}>
        <div style={{ fontSize: 36, color: "#8de0b7" }}>COLIN BAILLIE</div>
        <div style={{ fontSize: 110, marginTop: 24 }}>Engineer. Producer.</div>
        <div style={{ fontSize: 34, marginTop: 36, color: "#b1d6cb" }}>Founding engineer at MyAura</div>
      </div>
    ),
    size
  );
}
