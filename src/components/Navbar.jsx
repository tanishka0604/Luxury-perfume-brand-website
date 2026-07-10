import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PiMagnifyingGlassLight, PiHeartLight, PiHandbagLight, PiListLight, PiXLight } from "react-icons/pi";
import { useShop } from "../hooks/useShop";

const links = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Best Sellers", href: "#best-sellers" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlistCount } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-panel !border-x-0 !border-t-0 py-3" : "bg-transparent py-6"
        }`}
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-10">
          <a href="#home" className="font-display text-2xl md:text-[26px] tracked text-ivory">
            LUMI<span className="text-champagne">È</span>RE
          </a>

          <ul className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="relative text-[12px] tracked-sm uppercase text-ivory-soft/85 hover:text-champagne transition-colors duration-300 group"
                >
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 md:gap-5 text-ivory">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="hover:text-champagne transition-colors"
            >
              <PiMagnifyingGlassLight size={20} />
            </button>
            <button aria-label="Wishlist" className="relative hover:text-champagne transition-colors">
              <PiHeartLight size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 text-[9px] bg-champagne text-obsidian rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button aria-label="Shopping cart" className="relative hover:text-champagne transition-colors">
              <PiHandbagLight size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 text-[9px] bg-champagne text-obsidian rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden hover:text-champagne transition-colors"
            >
              <PiListLight size={22} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-obsidian/97 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-ivory">
                <PiXLight size={26} />
              </button>
            </div>
            <ul className="flex flex-col items-center gap-8 mt-10">
              {links.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-ivory hover:text-champagne transition-colors"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-obsidian/95 backdrop-blur-xl flex items-start justify-center pt-32 px-6"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl"
            >
              <div className="flex items-center gap-4 border-b hairline pb-4">
                <PiMagnifyingGlassLight size={22} className="text-champagne" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search fragrances, notes, collections…"
                  className="bg-transparent flex-1 outline-none text-ivory placeholder:text-ivory-soft/40 font-display text-xl"
                />
                <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-ivory-soft/60 hover:text-champagne">
                  <PiXLight size={20} />
                </button>
              </div>
              <p className="mt-4 text-[11px] tracked-sm text-ivory-soft/40 uppercase">
                Try “Golden Oud”, “Floral”, or “Gift Sets”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
