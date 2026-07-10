import { motion } from "framer-motion";
import { PiArrowUpRightLight } from "react-icons/pi";
import SectionHeading from "./SectionHeading";
import { categories } from "../data/products";

export default function Categories() {
  return (
    <section className="relative py-24 md:py-32 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Explore by Character"
          title="Fragrance"
          italic="Categories"
          subtitle="Every scent begins with a family. Find the one that feels like you."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.a
              href="#collection"
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="group relative h-52 flex flex-col justify-between p-7 overflow-hidden border hairline"
              style={{ background: `linear-gradient(155deg, ${cat.accent}14, transparent 65%)` }}
            >
              <div
                className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-25 group-hover:opacity-45 transition-opacity duration-700"
                style={{ background: cat.accent }}
              />
              <div className="flex items-start justify-between relative z-10">
                <span className="text-[10px] tracked-sm uppercase text-ivory-soft/50">0{i + 1}</span>
                <PiArrowUpRightLight
                  className="text-ivory-soft/40 group-hover:text-champagne group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                  size={18}
                />
              </div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl md:text-3xl text-ivory group-hover:text-champagne transition-colors duration-300">
                  {cat.name}
                </h3>
                <p className="text-xs text-ivory-soft/50 mt-1.5 font-light">{cat.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
