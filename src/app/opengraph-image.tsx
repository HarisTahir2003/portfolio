import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#161616",
          color: "#f4f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#ffc562", marginTop: 16 }}>{profile.title}</div>
        <div style={{ fontSize: 28, color: "#b9b4aa", marginTop: 32, maxWidth: 1000 }}>
          LLM & RAG systems · Machine learning · Full-stack products
        </div>
      </div>
    ),
    size
  );
}
