import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PiEyeLight, PiHeart, PiHeartLight, PiHandbagLight, PiXLight, PiStarFill } from "react-icons/pi";
import SectionHeading from "./SectionHeading";
import BottleArt from "./BottleArt";
import { bestSellers } from "../data/products";
import { useShop } from "../hooks/useShop";

function QuickViewModal({ product, onClose }) {
  const { toggleWishlist, wishlisted, addToCart } = useShop();
  if (!product) return null;
  const isWishlisted = !!wishlisted[product.id];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[90] bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-5"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="glass-panel max-w-3xl w-full grid md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <div className={`relative h-72 md:h-full flex items-center justify-center bg-gradient-to-br ${product.gradient}`}>
            <BottleArt accent={product.accent} className="h-56 md:h-72 w-auto" />
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 w-9 h-9 rounded-full glass-panel flex items-center justify-center text-ivory md:hidden"
            >
              <PiXLight size={18} />
            </button>
          </div>
          <div className="p-8 md:p-10 relative">
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="hidden md:flex absolute top-6 right-6 w-9 h-9 rounded-full border hairline items-center justify-center text-ivory hover:text-champagne"
            >
              <PiXLight size={18} />
            </button>
            <span className="text-[10px] tracked-sm uppercase text-champagne">{product.tag}</span>
            <h3 className="font-display text-3xl text-ivory mt-2">{product.name}</h3>
            <p className="text-sm text-ivory-soft/60 mt-2 font-light">{product.notes}</p>
            <div className="flex items-center gap-1 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <PiStarFill key={i} size={13} className="text-champagne" />
              ))}
              <span className="text-xs text-ivory-soft/50 ml-2">Exceptional (98% recommend)</span>
            </div>
            <p className="mt-6 text-sm text-ivory-soft/60 font-light leading-relaxed">
              Presented in hand-finished glass with a solid brass cap, this eau de parfum unfolds over
              eight hours across three distinct movements — bright, floral, and warmly resinous.
            </p>
            <div className="flex items-baseline gap-3 mt-6">
              <span className="font-display text-2xl text-ivory">${product.price}</span>
              {product.oldPrice && (
                <span className="text-sm text-ivory-soft/40 line-through">${product.oldPrice}</span>
              )}
            </div>
            <div className="flex gap-3 mt-7">
              <button
                onClick={() => addToCart(product.name)}
                className="flex-1 flex items-center justify-center gap-2 text-[11px] tracked-sm uppercase text-obsidian bg-champagne px-5 py-3.5 hover:bg-champagne-light transition-colors"
              >
                <PiHandbagLight size={16} /> Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className="w-12 h-12 shrink-0 border hairline flex items-center justify-center text-ivory hover:text-champagne transition-colors"
              >
                {isWishlisted ? <PiHeart className="text-champagne" /> : <PiHeartLight />}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function BestSellers() {
  const [quickView, setQuickView] = useState(null);
  const { toggleWishlist, wishlisted, addToCart } = useShop();

  return (
    <section id="best-sellers" className="relative py-24 md:py-32 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Most Coveted"
          title="Best"
          italic="Sellers"
          subtitle="The fragrances our clients return for, season after season."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {bestSellers.map((product, i) => {
            const isWishlisted = !!wishlisted[product.id];
            return (
              <motion.div
                key={product.id + i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden glass-panel"
              >
                <div className={`relative h-64 flex items-center justify-center bg-gradient-to-br ${product.gradient}`}>
                  <span
                    className={`absolute top-4 left-4 z-10 text-[10px] tracked-sm uppercase px-3 py-1.5 font-medium ${
                      product.tag === "Bestseller" ? "bg-champagne text-obsidian" : "glass-panel text-ivory"
                    }`}
                  >
                    {product.tag}
                  </span>
                  <BottleArt accent={product.accent} className="h-48 w-auto" />

                  <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/55 transition-colors duration-500 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => setQuickView(product)}
                      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-champagne translate-y-3 group-hover:translate-y-0 transition-transform duration-500"
                      aria-label="Quick view"
                    >
                      <PiEyeLight size={18} />
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id, product.name)}
                      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-champagne translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-75"
                      aria-label="Toggle wishlist"
                    >
                      {isWishlisted ? <PiHeart className="text-champagne" /> : <PiHeartLight />}
                    </button>
                    <button
                      onClick={() => addToCart(product.name)}
                      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-champagne translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-150"
                      aria-label="Add to cart"
                    >
                      <PiHandbagLight size={18} />
                    </button>
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-lg text-ivory">{product.name}</h3>
                    <p className="text-xs text-ivory-soft/55 mt-1 font-light">{product.notes}</p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <div className="font-display text-base text-ivory">${product.price}</div>
                    {product.oldPrice && (
                      <div className="text-[11px] text-ivory-soft/40 line-through">${product.oldPrice}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {quickView && <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />}
    </section>
  );
}
