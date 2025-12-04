import React from "react";

export const Button = ({ children, variant = "primary", ...props }: any) => {
  const styles: any = {
    primary: {
      padding: "10px 20px",
      background: "#007bff",
      color: "#fff",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      fontWeight: 500,
      transition: "all 0.2s",
    },
    secondary: {
      padding: "10px 20px",
      background: "#f0f0f0",
      color: "#333",
      borderRadius: 8,
      border: "1px solid #ccc",
      cursor: "pointer",
      fontWeight: 500,
      transition: "all 0.2s",
    },
  };

  return (
    <button
      {...props}
      style={{
        ...styles[variant],
        ...(props.style || {}),
      }}
    >
      {children}
    </button>
  );
};
