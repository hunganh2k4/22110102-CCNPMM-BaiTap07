import React from "react";
import { Button } from "./Button";

export const CartItemCard = ({ item, onIncrease, onDecrease, onDelete, onToggleSelect }: any) => {
  const id = item._id ?? item.id;
  return (
    <div style={styles.container}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <input
          type="checkbox"
          checked={!!item.selected}
          onChange={(e) => onToggleSelect && onToggleSelect(id, e.target.checked)}
        />
        <img src={item.image || ""} alt={item.name} style={styles.image} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>{item.name}</div>
          <div style={{ color: "#888", fontSize: 13, marginBottom: 6 }}>
            {item.description ? (item.description.length > 80 ? `${item.description.slice(0, 80)}...` : item.description) : null}
          </div>
          <div style={{ color: "#ff4d4f", fontWeight: 700 }}>{formatPrice(item.price)}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Button size="sm" variant="secondary" onClick={() => onDecrease && onDecrease(id)}>-</Button>
        <div style={{ minWidth: 28, textAlign: "center" }}>{item.quantity}</div>
        <Button size="sm" variant="secondary" onClick={() => onIncrease && onIncrease(id)}>+</Button>
        <Button size="sm" variant="danger" onClick={() => onDelete && onDelete(id)}>Xóa</Button>
      </div>
    </div>
  );
};

const formatPrice = (p: any) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(Number(p || 0));

const styles: any = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    marginBottom: 12
  },
  image: {
    width: 64,
    height: 64,
    objectFit: "contain",
    borderRadius: 6,
    background: "#f7f7f7",
    padding: 6
  }
};
