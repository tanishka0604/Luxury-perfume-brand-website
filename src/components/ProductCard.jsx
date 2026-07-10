import { motion } from "framer-motion";
import { PiHeart, PiHeartLight, PiStarFill, PiHandbagLight } from "react-icons/pi";
import BottleArt from "./BottleArt";
import { useShop } from "../hooks/useShop";

export default function ProductCard({ product, index = 0, tag }) {
  const { toggleWishlist, wishlisted, addToCart } = useShop();
  const isWishlisted = !!wishlisted[product.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative rounded-sm overflow-hidden glass-panel"
    >
      <div className={`relative h-72 flex items-center justify-center bg-gradient-to-br ${product.gradient} overflow-hidden`}>
        <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.18),transparent_60%)]" />

        {(product.discount > 0 || tag) && (
          <span className="absolute top-4 left-4 z-10 text-[10px] tracked-sm uppercase bg-champagne text-obsidian px-3 py-1.5 font-medium">
            {tag ? tag : `-${product.discount}%`}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label="Toggle wishlist"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-champagne transition-colors"
        >
          {isWishlisted ? <PiHeart className="text-champagne" /> : <PiHeartLight />}
        </button>

        <motion.div
          whileHover={{ scale: 1.08, rotate: -1 }}
          transition={{ duration: 0.5 }}
          className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
        >
          <BottleArt accent={product.accent} className="h-56 w-auto" />
        </motion.div>
      </div>

      <div className="p-6">
        {product.family && (
          <span className="text-[10px] tracked-sm uppercase text-champagne/80">{product.family}</span>
        )}
        <h3 className="font-display text-xl text-ivory mt-1.5">{product.name}</h3>
        <p className="text-xs text-ivory-soft/60 mt-1.5 font-light">{product.notes}</p>

        {product.rating && (
          <div className="flex items-center gap-1.5 mt-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <PiStarFill
                key={i}
                size={12}
                className={i < Math.round(product.rating) ? "text-champagne" : "text-white/15"}
              />
            ))}
            <span className="text-[11px] text-ivory-soft/50 ml-1">
              {product.rating} ({product.reviews})
            </span>
          </div>
        )}

        <div className="flex items-center justify-between mt-5 pt-5 border-t hairline">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg text-ivory">${product.price}</span>
            {product.oldPrice && (
              <span className="text-xs text-ivory-soft/40 line-through">${product.oldPrice}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product.name)}
            className="flex items-center gap-2 text-[11px] tracked-sm uppercase text-obsidian bg-ivory px-4 py-2.5 hover:bg-champagne transition-colors duration-300"
          >
            <PiHandbagLight size={15} /> Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
