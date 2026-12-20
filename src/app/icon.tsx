import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// A monogram favicon in the site's obsidian and lime.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07080a",
          color: "#c8ff3d",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        HT
      </div>
    ),
    { ...size },
  );
}
