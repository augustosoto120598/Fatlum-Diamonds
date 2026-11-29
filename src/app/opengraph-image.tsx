import { ImageResponse } from "next/og";

export const alt = "Fatlum Diamonds — lose Diamanten, Preis auf Anfrage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const gold = { light: "#e4d3b0", mid: "#c6a56a", dark: "#8a7049" };

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f4f0",
          color: "#1c1b19",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="88" height="88" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="16.25" fill="none" stroke={gold.mid} strokeWidth="0.7" />
            <path d="M18 10.2 24.8 16.2 18 25.8 11.2 16.2Z" fill="none" stroke={gold.light} strokeWidth="0.55" />
            <path d="M11.2 16.2h13.6" fill="none" stroke={gold.mid} strokeWidth="0.45" />
            <path d="M18 10.2 14.4 16.2 18 25.8 21.6 16.2Z" fill={gold.mid} />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, letterSpacing: 18, fontFamily: "Georgia", lineHeight: 1 }}>FATLUM</div>
            <div style={{ fontSize: 20, letterSpacing: 14, marginTop: 12, color: "#4e4943" }}>DIAMONDS</div>
          </div>
        </div>
        <div style={{ width: 96, height: 1, background: "#1c1b19", marginTop: 40 }} />
        <div style={{ fontSize: 26, marginTop: 28 }}>Lose Diamanten · Preis auf Anfrage</div>
      </div>
    ),
    { ...size },
  );
}