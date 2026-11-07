import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default Open Graph image for every page (pages can override with their own opengraph-image). */
export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/asif-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(160deg,#f5f0ff 0%,#ffffff 55%,#fff3e6 100%)",
        padding: 72,
      }}
    >
      <div
        style={{ display: "flex", height: 10, width: 220, borderRadius: 10, background: "linear-gradient(90deg,#7B2FF7,#E5307A,#FF8A00)" }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <img src={src} width={520} height={189} alt="" />
        <div style={{ display: "flex", marginTop: 44, fontSize: 76, fontWeight: 800, color: "#0B1B3F", letterSpacing: -2 }}>
          Where Ideas Become Innovation.
        </div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 34, color: "#4a5675" }}>Big Ideas. Bold Minds. Real Impact.</div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#66718d" }}>Startup incubator · Kumbakonam, Thanjavur District, Tamil Nadu</div>
    </div>,
    size,
  );
}
