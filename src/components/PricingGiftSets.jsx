import { motion } from "framer-motion";
import { PiCheckLight, PiCrownSimpleLight } from "react-icons/pi";
import SectionHeading from "./SectionHeading";
import { giftSets } from "../data/products";
import { useShop } from "../hooks/useShop";

export default function PricingGiftSets() {
  const { addToCart } = useShop();

  return (
    <section className="relative py-24 md:py-32 bg-obsidian">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Gifting, Elevated"
          title="Pricing &"
          italic="Gift Sets"
          subtitle="Curated presentations for the moments that call for something more."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-start">
          {giftSets.map((set, i) => (
            <motion.div
              key={set.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative p-9 flex flex-col ${
                set.featured
                  ? "glass-panel md:-translate-y-4 border-champagne/60"
                  : "border hairline"
              }`}
            >
              {set.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[10px] tracked-sm uppercase bg-champagne text-obsidian px-4 py-1.5">
                  <PiCrownSimpleLight size={14} /> Most Loved
                </span>
              )}
              <h3 className="font-display text-2xl text-ivory">{set.name}</h3>
              <p className="text-xs text-ivory-soft/50 mt-1.5 font-light">{set.tagline}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl text-gradient-gold">${set.price}</span>
              </div>

              <div className="gold-divider my-7" />

              <ul className="space-y-3.5 flex-1">
                {set.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ivory-soft/70 font-light">
                    <PiCheckLight className="text-champagne mt-0.5 shrink-0" size={16} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => addToCart(set.name)}
                className={`mt-9 w-full py-3.5 text-[12px] tracked-sm uppercase transition-colors duration-500 ${
                  set.featured
                    ? "bg-champagne text-obsidian hover:bg-champagne-light"
                    : "border border-champagne/60 text-ivory hover:bg-champagne hover:text-obsidian"
                }`}
              >
                Buy Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
