"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { RankedProduct } from "@/types/derma";
import { CartDrawer, CartItem } from "@/components/CartDrawer";
import { useAuth } from "@/context/AuthContext";

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  openCart: () => void;
  addToCart: (product: RankedProduct) => void;
  addComboToCart: (products: RankedProduct[]) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, isReady } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const storageKey = `skintopia_cart_${user?.id ?? "guest"}`;

  // Load saved cart whenever auth session settles or user switches
  useEffect(() => {
    if (!isReady || typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setItems(Array.isArray(parsed) ? parsed : []);
      } else {
        setItems([]);
      }
    } catch {
      setItems([]);
    }
    setLoadedKey(storageKey);
  }, [isReady, storageKey]);

  // Persist cart only after the current storageKey has been loaded
  useEffect(() => {
    if (!isReady || loadedKey !== storageKey || typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isReady, loadedKey, storageKey]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const addToCart = (product: RankedProduct) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  const addComboToCart = (products: RankedProduct[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const product of products) {
        const idx = next.findIndex((i) => i.product.id === product.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ product, quantity: 1 });
        }
      }
      return next;
    });
    showToast(`Đã thêm Combo ${products.length} sản phẩm vào giỏ hàng`);
    setIsOpen(true);
  };

  const updateQty = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        openCart: () => setIsOpen(true),
        addToCart,
        addComboToCart,
      }}
    >
      {children}

      {toast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <CartDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={() => setItems([])}
      />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
