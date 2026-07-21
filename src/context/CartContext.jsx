import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { haptic, hapticNotify } from "../lib/telegram";

const CartContext = createContext(null);

const lineKey = (productId, size) => `${productId}__${size}`;

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [toast, setToast] = useState(null);

  const addItem = useCallback((product, size, qty = 1) => {
    setLines((prev) => {
      const key = lineKey(product.id, size);
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          icon: product.icon,
          size,
          qty,
        },
      ];
    });
    haptic("medium");
    setToast(`${product.name} добавлен в корзину`);
  }, []);

  const removeItem = useCallback((key) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
    haptic("light");
  }, []);

  const setQty = useCallback((key, qty) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty } : l))
    );
    haptic("light");
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const notifyOrderPlaced = useCallback(() => {
    hapticNotify("success");
  }, []);

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.qty * l.price, 0), [lines]);

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      toast,
      addItem,
      removeItem,
      setQty,
      clearCart,
      dismissToast,
      notifyOrderPlaced,
    }),
    [lines, count, subtotal, toast, addItem, removeItem, setQty, clearCart, dismissToast, notifyOrderPlaced]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
