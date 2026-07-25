import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE } from "@/lib/constants";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#232A2F",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(244,124,32,0.35), rgba(35,42,47,0) 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 24,
            background: "#F47C20",
            color: "#FFFFFF",
            fontSize: 52,
            fontWeight: 700,
          }}
        >
          Э
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 64,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: -1,
          }}
        >
          Компания «{SITE_NAME}»
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            maxWidth: 900,
            fontSize: 30,
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          {SITE_TITLE.split("—")[1]?.trim() ?? SITE_TITLE}
        </div>
      </div>
    ),
    { ...size },
  );
}
