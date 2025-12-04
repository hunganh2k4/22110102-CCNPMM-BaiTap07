import React from "react";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  style = {},
  ...props
}: any) => {
  const base: any = {
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.15s ease",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  };

  const sizes: any = {
    sm: { padding: "6px 10px", fontSize: 13 },
    md: { padding: "10px 16px", fontSize: 15 },
  };

  const variants: any = {
    primary: {
      background: "#1890ff",
      color: "#fff",
      border: "1px solid rgba(0,0,0,0.06)",
    },
    secondary: {
      background: "#f5f7fa",
      color: "#222",
      border: "1px solid #e6e9ee",
    },
    danger: {
      background: "#ff4d4f",
      color: "#fff",
      border: "1px solid rgba(0,0,0,0.06)",
    },
  };

  const combined = {
    ...base,
    ...(sizes[size] || sizes.md),
    ...(variants[variant] || variants.primary),
    ...(style || {}),
  };

  return (
    <button
      {...props}
      style={combined}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.filter = "brightness(0.95)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.filter = "none";
      }}
    >
      {children}
    </button>
  );
};
