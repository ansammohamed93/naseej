import { createContext, useContext, useEffect, useMemo, useState } from "react";

const BagContext = createContext(null);
const STORE = "naseej:bag";

// السلة بتحفظ في المتصفح، عشان القطع تفضل فيها لو الصفحة اتعملها تحديث.
export function BagProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORE) || "[]");
      if (Array.isArray(saved)) setLines(saved);
    } catch {
      /* سلة قديمة مش مقروءة، نبدأ فاضية */
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORE, JSON.stringify(lines));
  }, [lines]);

  const api = useMemo(() => {
    const addProduct = (product, size, label) =>
      setLines((prev) => {
        const key = "p:" + product.id + ":" + size;
        const found = prev.find((l) => l.key === key);
        if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
        return [...prev, { key, kind: "product", id: product.id, size, label, price: product.price, qty: 1 }];
      });

    const addLook = (picks, size, label) =>
      setLines((prev) => {
        const key = "l:" + picks.map((p) => p.id).join("+") + ":" + size;
        const price = picks.reduce((sum, p) => sum + p.price, 0);
        if (prev.find((l) => l.key === key)) return prev;
        return [...prev, { key, kind: "look", id: key, size, label, price, qty: 1 }];
      });

    const remove = (key) => setLines((prev) => prev.filter((l) => l.key !== key));
    const bump = (key, delta) =>
      setLines((prev) =>
        prev
          .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
          .filter((l) => l.qty > 0)
      );
    const clear = () => setLines([]);

    return { lines, addProduct, addLook, remove, bump, clear, open, setOpen };
  }, [lines, open]);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

  return <BagContext.Provider value={{ ...api, count, total }}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}
