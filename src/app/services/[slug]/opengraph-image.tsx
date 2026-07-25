import { ImageResponse } from "next/og";
import { getServiceBySlug } from "@/lib/data/services";
import { SITE_NAME } from "@/lib/constants";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  const title = service?.title ?? SITE_NAME;
  const category = service?.category ?? "Строительный контроль";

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
            "radial-gradient(circle at 85% 15%, rgba(244,124,32,0.35), rgba(35,42,47,0) 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 2,
            color: "#FF9A3D",
          }}
        >
          {category}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 980,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#FFFFFF",
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 56,
            fontSize: 28,
            fontWeight: 600,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          Компания «{SITE_NAME}»
        </div>
      </div>
    ),
    { ...size },
  );
}
