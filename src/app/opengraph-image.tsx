import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = site.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#1C1B17";
const gap = 22;

export default async function OpenGraphImage() {
  const png = await readFile(
    join(process.cwd(), "public/logo/tabpeace-mark-512.png"),
  );
  const mark = `data:image/png;base64,${png.toString("base64")}`;
  const words = ["way", "to", "handle", "too", "many", "tabs."];
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#F5EEE2",
        backgroundImage:
          "radial-gradient(rgba(28,27,23,0.14) 2px, transparent 2.5px)",
        backgroundSize: "28px 28px",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: `6px solid ${ink}`,
          padding: "56px 64px 44px",
          color: ink,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: -2,
            marginTop: 40,
          }}
        >
          <span style={{ marginRight: gap }}>A</span>
          <span
            style={{
              background: "#FF6600",
              border: `5px solid ${ink}`,
              borderRadius: 16,
              boxShadow: `8px 8px 0 ${ink}`,
              padding: "0 22px 6px",
              marginRight: gap + 8,
              transform: "rotate(-1.5deg)",
            }}
          >
            smarter
          </span>
          {words.map((w, i) => (
            <span
              key={w}
              style={{ marginRight: i === words.length - 1 ? 0 : gap }}
            >
              {w}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mark} width={56} height={56} alt="" />
            <div
              style={{
                marginLeft: 18,
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              {site.name}
            </div>
          </div>
          <div style={{ fontSize: 30, fontFamily: "monospace" }}>
            {`by ${site.author}`}
          </div>
        </div>
      </div>
    </div>,
    { ...size },
  );
}
