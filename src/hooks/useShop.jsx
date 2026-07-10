import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PiCheckCircleLight } from "react-icons/pi";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [wishlisted, setWishlisted] = useState({});
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const pushToast = useCallback((message) => {
    const id = idRef.current++;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (name) => {
      setCartCount((c) => c + 1);
      pushToast(`${name} added to bag`);
    },
    [pushToast]
  );

  const toggleWishlist = useCallback(
    (id, name) => {
      setWishlisted((prev) => {
        const isOn = !!prev[id];
        setWishlistCount((c) => (isOn ? Math.max(0, c - 1) : c + 1));
        pushToast(isOn ? `${name} removed from wishlist` : `${name} saved to wishlist`);
        return { ...prev, [id]: !isOn };
      });
    },
    [pushToast]
  );

  return (
    <ShopContext.Provider
      value={{ cartCount, wishlistCount, wishlisted, addToCart, toggleWishlist }}
    >
      {children}
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-2 items-end">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="glass-panel flex items-center gap-2 rounded-full px-5 py-3 text-ivory text-xs tracked-sm shadow-2xl"
            >
              <PiCheckCircleLight className="text-champagne text-base shrink-0" />
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
