import { ImageResponse } from "next/og";

export const alt = "Kane Li — Data Science and AI leader, researcher, educator and writer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#09090b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "80px 88px",
        position: "relative",
      }}
    >
      {/* Left accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 6,
          height: "100%",
          background: "#4f46e5",
        }}
      />

      {/* Name */}
      <h1
        style={{
          fontFamily: "serif",
          fontSize: 84,
          fontWeight: 700,
          color: "#f4f4f5",
          margin: 0,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
        }}
      >
        Kane Li
      </h1>

      {/* Tagline */}
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 28,
          color: "#a1a1aa",
          margin: "28px 0 0",
          lineHeight: 1.4,
          maxWidth: 780,
        }}
      >
        Data Science and AI leader, researcher, educator and writer.
      </p>
    </div>,
    { ...size }
  );
}
