import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/data/articles";
import { SITE_NAME } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  const title = article?.title ?? SITE_NAME;
  const category = article?.category ?? "Статья";
  const date = article ? formatDate(article.date) : "";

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
            alignItems: "center",
            fontSize: 26,
            fontWeight: 600,
            color: "#FF9A3D",
          }}
        >
          <span style={{ textTransform: "uppercase", letterSpacing: 2 }}>{category}</span>
          {date && (
            <span style={{ marginLeft: 16, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
              {date}
            </span>
          )}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 980,
            fontSize: 56,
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
