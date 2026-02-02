"use client";

import React from "react";

interface RomanticInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  isTextArea?: boolean;
}

const RomanticInput: React.FC<RomanticInputProps> = ({
  label,
  isTextArea = false,
  className = "",
  style,
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    marginBottom: "1rem",
    width: "100%",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "var(--foreground)",
    paddingLeft: "0.25rem",
  };

  const Component = isTextArea ? "textarea" : "input";

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <Component
        className={`${className}`}
        style={{
          ...style,
          minHeight: isTextArea ? "100px" : "auto",
          resize: isTextArea ? "vertical" : "none",
        }}
        {...(props as any)}
      />
    </div>
  );
};

export default RomanticInput;
