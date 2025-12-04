import React from "react";

export const Card = ({ children, style }: any) => (
  <div
    style={{
      padding: 20,
      borderRadius: 12,
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      background: "#fff",
      marginBottom: 16,
      ...style,
    }}
  >
    {children}
  </div>
);
