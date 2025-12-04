import React from "react";

export const Card = ({ children, style }: any) => (
  <div
    style={{
      padding: 16,
      borderRadius: 12,
      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      background: "#fff",
      marginBottom: 16,
      ...style,
    }}
  >
    {children}
  </div>
);
