import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#173F35",
      }}
    >
      <svg width="120" height="120" viewBox="0 0 64 64">
        <path
          d="M12 50V25l20-13 20 13v25M22 50V33h20v17M32 12v14"
          fill="none"
          stroke="#FFFEFA"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    size,
  );
}
