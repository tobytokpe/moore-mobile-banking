import React from "react";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import { useBackground } from "../contexts/BackgroundContext";

interface BgHeaderProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function BgHeader({ children, style }: BgHeaderProps) {
  const { background } = useBackground();
  const customBg = background.url;

  return (
    <div
      style={{
        position: "relative",
        background: "#4361ee",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Background image – custom or default */}
      <img
        src={customBg ?? imgOnboarding}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
        }}
      />

      {/* Dark overlay – slightly stronger for custom images so text stays readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: customBg ? "rgba(0,0,0,0.42)" : "rgba(0,0,0,0.20)",
          pointerEvents: "none",
        }}
      />

      {/* Content layer */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}