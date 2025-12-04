import React from "react";
import { Button } from "./Button";

export const Modal = ({ open, onClose, children, title }: any) => {
  if (!open) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
        <div>{children}</div>
        <Button onClick={onClose} variant="secondary" style={{ marginTop: 16 }}>
          Close
        </Button>
      </div>
    </div>
  );
};

const styles: any = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  box: {
    background: "#fff",
    padding: 24,
    borderRadius: 12,
    minWidth: 320,
    maxWidth: "90%",
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
  },
};
