import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";

export const CartItemCard = ({
  item,
  onIncrease,
  onDecrease,
  onDelete,
}: any) => (
  <Card style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div>
      <h4 style={{ margin: "0 0 4px 0" }}>{item.name}</h4>
      <p style={{ margin: 0 }}>Giá: <strong>{item.price}</strong></p>
      <p style={{ margin: 0 }}>Số lượng: <strong>{item.quantity}</strong></p>
    </div>
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Button variant="secondary" onClick={() => onDecrease(item)}>-</Button>
      <Button variant="secondary" onClick={() => onIncrease(item)}>+</Button>
      <Button variant="primary" onClick={() => onDelete(item.id)}>Delete</Button>
    </div>
  </Card>
);
