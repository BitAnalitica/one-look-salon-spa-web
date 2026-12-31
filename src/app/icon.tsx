import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F2A27",
          borderRadius: 32,
          border: "3px solid #8FA89A",
          color: "#D8B9A0",
          fontSize: 34,
          fontFamily: "Georgia, serif",
        }}
      >
        O
      </div>
    ),
    size,
  );
}
