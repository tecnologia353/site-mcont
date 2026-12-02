import { ImageResponse } from "next/og";

/** Gera o cartão social da MCont para Open Graph e Twitter/X. */
export function renderOgImage(size: { width: number; height: number }) {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0d1b2a",
          backgroundImage:
            "radial-gradient(circle at 84% 18%, rgba(0, 128, 200, 0.42) 0%, rgba(0, 128, 200, 0) 56%), radial-gradient(circle at 18% 88%, rgba(127, 184, 230, 0.22) 0%, rgba(127, 184, 230, 0) 50%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Topo com símbolo e nome da marca */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <svg width="52" height="44" viewBox="0 0 120 100">
            <polygon points="8,92 8,18 28,18 54,52 54,78 28,46 28,92" fill="#ffffff" />
            <rect x="58" y="60" width="8" height="32" fill="#7fb8e6" />
            <rect x="69" y="48" width="8" height="44" fill="#7fb8e6" />
            <rect x="80" y="30" width="16" height="62" fill="#ffffff" />
            <polyline
              points="10,72 46,42 64,56 100,18"
              fill="none"
              stroke="#7fb8e6"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <polygon points="86,14 106,10 102,30" fill="#7fb8e6" />
          </svg>
          <span
            style={{
              marginLeft: "18px",
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            MCONT Assessoria Contábil
          </span>
        </div>

        {/* Título principal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#ffffff",
            }}
          >
            Contabilidade de confiança,
          </div>
          <div
            style={{
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#7fb8e6",
            }}
          >
            perto de você.
          </div>
        </div>

        {/* Rodapé com localização */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 24,
              color: "#c9d3df",
              letterSpacing: "0.02em",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#7fb8e6",
                marginRight: "14px",
              }}
            />
            Rio Preto e Jaci · SP
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#a9b6c6",
              letterSpacing: "0.04em",
            }}
          >
            Fiscal · Contábil · Pessoal · MEI
          </div>
        </div>
      </div>
    ),
    size,
  );
}
