import React from "react";

export const Input = ({ label, ...props }: any) => (
  <div style={{ marginBottom: 16, display: "flex", flexDirection: "column" }}>
    {label && <label style={{ marginBottom: 6, fontWeight: 500 }}>{label}</label>}
    <input
      {...props}
      style={{
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid #ccc",
        outline: "none",
        fontSize: 14,
        transition: "border 0.2s",
      }}
      onFocus={(e) => (e.currentTarget.style.border = "1px solid #007bff")}
      onBlur={(e) => (e.currentTarget.style.border = "1px solid #ccc")}
    />
  </div>
);
