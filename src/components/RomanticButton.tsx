"use client";

import React from "react";

interface RomanticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  fullWidth?: boolean;
}

const RomanticButton: React.FC<RomanticButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  style,
  ...props
}) => {
  const baseStyles: React.CSSProperties = {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    borderRadius: "var(--radius)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: fullWidth ? "100%" : "auto",
    fontWeight: 600,
    boxShadow: variant === "primary" ? "var(--shadow)" : "none",
    ...style,
  };

  const variantStyles = {
    primary: {
      background: "var(--primary)",
      color: "var(--white)",
    },
    secondary: {
      background: "var(--secondary)",
      color: "var(--foreground)",
    },
    outline: {
      background: "transparent",
      color: "var(--primary)",
      border: "2px solid var(--primary)",
    },
  };

  return (
    <button
      className={`${className}`}
      style={{ ...baseStyles, ...variantStyles[variant] }}
      {...props}
    >
      {children}
    </button>
  );
};

export default RomanticButton;
