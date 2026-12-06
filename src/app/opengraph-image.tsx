import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Brand colours from DESIGN.md (static literals: ImageResponse cannot read CSS tokens). */
const forest = "#173F35";
const ivory = "#F7F6F0";
const sand = "#E5DCCB";
const terracotta = "#C76F4E";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: forest,
        color: ivory,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: ivory,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 64 64">
            <path
              d="M12 50V25l20-13 20 13v25M22 50V33h20v17M32 12v14"
              fill="none"
              stroke={forest}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 940 }}>
          Your property. A clearer next chapter.
        </div>
        <div style={{ fontSize: 30, color: sand }}>
          Direct purchase of rented homes · No broker fees · EN / NL
        </div>
      </div>
      <div style={{ height: 8, width: 160, background: terracotta, borderRadius: 4 }} />
    </div>,
    size,
  );
}
