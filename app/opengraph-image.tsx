import { ImageResponse } from "next/og";

export const alt = "The Hacker Smith — Practical Technology Education";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          backgroundColor: "#0B1324",
          backgroundImage:
            "linear-gradient(135deg, #0B1324 0%, #131F3A 60%, #162036 100%)",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            backgroundImage:
              "linear-gradient(90deg, #0F766E 0%, #1D4ED8 55%, #2DD4BF 100%)",
          }}
        />

        {/* Brand mark row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 88,
              height: 88,
              borderRadius: 18,
              backgroundColor: "#162036",
              border: "2px solid #2DD4BF",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 42,
                fontWeight: 800,
                color: "#2DD4BF",
                letterSpacing: 1,
              }}
            >
              THS
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              color: "#F7F6F2",
              letterSpacing: 3,
            }}
          >
            THE HACKER SMITH
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 34,
            fontWeight: 600,
            color: "#2DD4BF",
          }}
        >
          Live Online Technology Bootcamps
        </div>

        {/* Domain row (editorial ruled cadence, no pill clutter) */}
        <div
          style={{
            display: "flex",
            marginTop: 48,
            padding: "16px 36px",
            borderTop: "1px solid rgba(247, 246, 242, 0.2)",
            borderBottom: "1px solid rgba(247, 246, 242, 0.2)",
            gap: 24,
            alignItems: "center",
            fontSize: 24,
            fontWeight: 500,
            color: "#F7F6F2",
          }}
        >
          <span>SOC Analyst</span>
          <span style={{ color: "#2DD4BF" }}>·</span>
          <span>Ethical Hacking</span>
          <span style={{ color: "#2DD4BF" }}>·</span>
          <span>Data Science &amp; AI</span>
        </div>

        {/* Bottom line */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 48,
            fontSize: 22,
            color: "#94A3B8",
            letterSpacing: 1.5,
          }}
        >
          24-week live cohorts · USA · UK · India · thehackersmith.com
        </div>
      </div>
    ),
    { ...size }
  );
}
