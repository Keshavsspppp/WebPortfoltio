import { ImageResponse } from "next/og";
import { profile, stats } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

// Flexbox only — ImageResponse has no grid support.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0e0c",
          color: "#fbf8f1",
          padding: 64,
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              background: "#22d3ee",
              color: "#0e0e0c",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 24, letterSpacing: 6, color: "#98948a" }}>
            {profile.location.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 34, color: "#22d3ee" }}>
            {profile.role} · {profile.subRole}
          </div>
        </div>

        <div style={{ display: "flex", gap: 48, borderTop: "4px solid #efece2", paddingTop: 28 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 52, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 20, letterSpacing: 3, color: "#98948a", marginTop: 6 }}>
                {s.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
