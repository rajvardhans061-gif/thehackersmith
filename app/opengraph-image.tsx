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
          backgroundColor: "#050B14",
          backgroundImage:
            "linear-gradient(135deg, #050B14 0%, #0A1C33 55%, #0D2540 100%)",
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
              "linear-gradient(90deg, #20C9D8 0%, #2E6BFF 50%, #20C9D8 100%)",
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
              borderRadius: 24,
              backgroundColor: "#0D2540",
              border: "2px solid #20C9D8",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 800,
                color: "#20C9D8",
                letterSpacing: 1,
              }}
            >
              THS
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: 4,
            }}
          >
            THE HACKER SMITH
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 34,
            fontWeight: 500,
            color: "#20C9D8",
          }}
        >
          Practical Technology Education
        </div>

        {/* Domain row */}
        <div
          style={{
            display: "flex",
            marginTop: 56,
            gap: 20,
            alignItems: "center",
          }}
        >
          {["Cybersecurity", "Ethical Hacking", "Data Science & AI"].map(
            (item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  padding: "12px 28px",
                  borderRadius: 999,
                  border: "1px solid rgba(32, 201, 216, 0.4)",
                  backgroundColor: "rgba(32, 201, 216, 0.08)",
                  fontSize: 26,
                  fontWeight: 600,
                  color: "#BFEFF8",
                }}
              >
                {item}
              </div>
            )
          )}
        </div>

        {/* Bottom line */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 48,
            fontSize: 22,
            color: "#64748B",
            letterSpacing: 2,
          }}
        >
          Six-month career accelerator programs · thehackersmith.com
        </div>
      </div>
    ),
    { ...size }
  );
}
