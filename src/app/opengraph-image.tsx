import { ImageResponse } from "next/og";
export const alt = "BitLabs — AI research and engineering, Tokyo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
/** Each cloth is dipped once more than the last; stops are the waterlines. */
const cloths = [
  { height: 340, dye: "#efefee 62%, #7f8284 66%" },
  { height: 400, dye: "#efefee 50%, #7f8284 54%, #7f8284 68%, #3c4043 72%" },
  {
    height: 460,
    dye: "#efefee 38%, #7f8284 42%, #7f8284 55%, #3c4043 59%, #3c4043 73%, #1f2224 77%",
  },
  {
    height: 510,
    dye: "#efefee 25%, #7f8284 29%, #7f8284 42%, #3c4043 46%, #3c4043 60%, #17191a 66%",
  },
  {
    height: 560,
    dye: "#efefee 10%, #7f8284 14%, #7f8284 27%, #3c4043 31%, #3c4043 46%, #0b0c0d 56%",
  },
];
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        background: "#f7f7f6",
        color: "#17191a",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 660,
          padding: "64px 0 64px 72px",
        }}
      >
        <span style={{ fontSize: 34 }}>λ bitlabs</span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 68,
            letterSpacing: -2,
            lineHeight: 1.1,
          }}
        >
          <span>Research depth.</span>
          <span>AI that works in your business.</span>
        </div>
        <span style={{ fontSize: 24, color: "#55585a" }}>
          bitlabs.site, Tokyo
        </span>
      </div>
      <div style={{ display: "flex", gap: 14, marginLeft: 24 }}>
        {cloths.map(({ height, dye }) => (
          <div
            key={height}
            style={{
              width: 80,
              height,
              backgroundImage: `linear-gradient(to bottom, ${dye})`,
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
