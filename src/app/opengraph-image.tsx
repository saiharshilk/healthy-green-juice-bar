import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Healthy Green Juice Bar, 30 John St, Financial District NYC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#1F4D2B",
          padding: 56,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#F5F1E6",
            border: "3px solid #0F1A12",
            outline: "1px solid #0F1A12",
            padding: "48px 56px",
            color: "#0F1A12",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 2 }}>
            <span>REMEDY COUNTER</span>
            <span style={{ color: "#9B1D3A" }}>No. 30 JOHN ST</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 96, lineHeight: 1, color: "#1F4D2B", fontWeight: 700, letterSpacing: -2 }}>
              Healthy Green Juice Bar
            </div>
            <div style={{ fontSize: 36, marginTop: 20 }}>
              Fresh juices, smoothies & açaí bowls in the Financial District.
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
            {[`${site.rating.value} stars on Google`, "To go only", "Cash preferred", site.phone.display].map((t, i) => (
              <span
                key={t}
                style={{
                  padding: "8px 20px",
                  borderRadius: 999,
                  border: "3px solid #0F1A12",
                  background: ["#F28C28", "#7BC043", "#F5F1E6", "#F5F1E6"][i],
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
