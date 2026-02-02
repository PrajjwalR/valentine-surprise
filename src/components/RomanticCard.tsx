"use client";

import React from "react";

interface RomanticCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const RomanticCard: React.FC<RomanticCardProps> = ({
  children,
  className = "",
  style,
}) => {
  return (
    <div
      className={`glass ${className}`}
      style={{
        padding: "clamp(1.5rem, 5vw, 2.5rem)",
        width: "90%",
        maxWidth: "500px",
        margin: "1rem auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default RomanticCard;
