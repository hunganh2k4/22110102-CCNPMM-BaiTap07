import React from "react";
import { CartItemCard } from "./CartItemCard";

export const CartList = ({ items = [], onIncrease, onDecrease, onDelete, onToggleSelect }: any) => (
  <div>
    {items.length === 0 ? (
      <p style={{ textAlign: "center", color: "#666", fontStyle: "italic", margin: 16 }}>Giỏ hàng trống</p>
    ) : (
      items.map((item: any) => (
        <CartItemCard
          key={item._id ?? item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onDelete={onDelete}
          onToggleSelect={onToggleSelect}
        />
      ))
    )}
  </div>
);
