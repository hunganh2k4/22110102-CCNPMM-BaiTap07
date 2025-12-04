import React from "react";
import { Button } from "./Button";

export const Modal = ({ open, onClose, children, title }: any) => {
  if (!open) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        <div style={styles.header}>
          {title && <h3 style={{ margin: 0 }}>{title}</h3>}
          <Button variant="secondary" onClick={onClose} size="sm">
            Đóng
          </Button>
        </div>
        <div style={{ marginTop: 12 }}>{children}</div>
      </div>
    </div>
  );
};

const styles: any = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  box: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    minWidth: 340,
    maxWidth: 800,
    width: "90%",
    boxShadow: "0 12px 36px rgba(0,0,0,0.16)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};
