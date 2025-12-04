import React from "react";
import { CartItemCard } from "./CartItemCard";

export const CartList = ({ items, onIncrease, onDecrease, onDelete }: any) => (
  <div>
    {items.length === 0 ? (
      <p style={{ textAlign: "center", color: "#666", fontStyle: "italic" }}>Giỏ hàng trống</p>
    ) : (
      items.map((item: any) => (
        <CartItemCard
          key={item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onDelete={onDelete}
        />
      ))
    )}
  </div>
);
