import { ImageResponse } from "next/og";

export const alt = "Imagen Digital Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#060609",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
          }}
        >
          <span
            style={{
              color: "#f1f5f9",
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            imagen
          </span>
          <span
            style={{
              color: "#a78bfa",
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            .digital
          </span>
        </div>
        <div
          style={{
            marginTop: 32,
            width: 320,
            height: 3,
            background: "linear-gradient(to right, #7c3aed, #06b6d4)",
            borderRadius: 2,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
