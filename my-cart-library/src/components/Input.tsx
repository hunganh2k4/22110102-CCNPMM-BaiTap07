import React from "react";

export const Input = ({ label, ...props }: any) => (
  <div style={{ marginBottom: 16, display: "flex", flexDirection: "column" }}>
    {label && <label style={{ marginBottom: 6, fontWeight: 600 }}>{label}</label>}
    <input
      {...props}
      style={{
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid #e6eaf0",
        outline: "none",
        fontSize: 14,
        transition: "border 0.15s",
        width: "100%",
        boxSizing: "border-box",
        background: "#fff",
      }}
      onFocus={(e) => (e.currentTarget.style.border = "1px solid #1890ff")}
      onBlur={(e) => (e.currentTarget.style.border = "1px solid #e6eaf0")}
    />
  </div>
);
