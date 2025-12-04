import { useState, useEffect, useCallback } from "react";

/**
 * items shape supported:
 * { _id?: string, id?: string|number, name, price, image?, quantity, selected? }
 */

const STORAGE_KEY = "anhphan_cart_items";

export const useCart = () => {
  const [items, setItems] = useState<any[]>([]);

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(JSON.parse(raw));
      }
    } catch (e) {
      console.warn("useCart: failed to load from localStorage", e);
    }
  }, []);

  const persist = (next: any[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn("useCart: failed to persist", e);
    }
  };

  const keyOf = (item: any) => item._id ?? item.id;

  const findIndex = (idOrItem: any, list = items) => {
    const id = typeof idOrItem === "object" ? keyOf(idOrItem) : idOrItem;
    return list.findIndex((i) => (i._id ?? i.id) === id);
  };

  const addItem = (item: any) => {
    const id = keyOf(item);
    const next = [...items];
    const idx = findIndex(id, next);
    if (idx > -1) {
      next[idx] = { ...next[idx], quantity: (next[idx].quantity || 0) + (item.quantity || 1) };
    } else {
      next.push({
        _id: item._id ?? item.id ?? `${Date.now()}`,
        id: item.id ?? item._id ?? undefined,
        name: item.name,
        price: item.price,
        image: item.image ?? item.img ?? "",
        quantity: item.quantity ?? 1,
        selected: typeof item.selected === "boolean" ? item.selected : true,
        ...item
      });
    }
    persist(next);
  };

  const increase = (idOrItem: any, by = 1) => {
    const next = items.map((i) =>
      (i._id ?? i.id) === (typeof idOrItem === "object" ? keyOf(idOrItem) : idOrItem)
        ? { ...i, quantity: (i.quantity || 0) + by }
        : i
    );
    persist(next);
  };

  const decrease = (idOrItem: any, by = 1) => {
    const next = items.map((i) => {
      if ((i._id ?? i.id) === (typeof idOrItem === "object" ? keyOf(idOrItem) : idOrItem)) {
        const q = Math.max(1, (i.quantity || 1) - by);
        return { ...i, quantity: q };
      }
      return i;
    });
    persist(next);
  };

  const updateItem = (idOrItem: any, data: any) => {
    const id = typeof idOrItem === "object" ? keyOf(idOrItem) : idOrItem;
    const next = items.map((i) => ((i._id ?? i.id) === id ? { ...i, ...data } : i));
    persist(next);
  };

  const removeItem = (idOrItem: any) => {
    const id = typeof idOrItem === "object" ? keyOf(idOrItem) : idOrItem;
    const next = items.filter((i) => (i._id ?? i.id) !== id);
    persist(next);
  };

  const toggleSelect = (idOrItem: any, selected: boolean) => {
    updateItem(idOrItem, { selected });
  };

  const selectAll = (selected: boolean) => {
    const next = items.map((i) => ({ ...i, selected }));
    persist(next);
  };

  const clearCart = () => {
    persist([]);
  };

  const getSelectedItems = useCallback(() => items.filter((i) => i.selected), [items]);

  const totalSelected = useCallback(
    () => getSelectedItems().reduce((s, it) => s + Number(it.price || 0) * Number(it.quantity || 0), 0),
    [items]
  );

  return {
    items,
    addItem,
    increase,
    decrease,
    updateItem,
    removeItem,
    toggleSelect,
    selectAll,
    clearCart,
    getSelectedItems,
    totalSelected
  };
};
