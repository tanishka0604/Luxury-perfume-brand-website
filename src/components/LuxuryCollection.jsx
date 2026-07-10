import { motion } from "framer-motion";
import { PiClockLight, PiPackageLight } from "react-icons/pi";
import SectionHeading from "./SectionHeading";
import BottleArt from "./BottleArt";
import { luxuryCollection } from "../data/products";
import ArchDivider from "./ArchDivider";

export default function LuxuryCollection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-obsidian-soft">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Grand Maison Series"
          title="The Luxury"
          italic="Collection"
          subtitle="Our most uncompromising formulations — limited runs, hand-numbered bottles, no shortcuts taken."
        />

        <div className="flex flex-col gap-24 md:gap-32">
          {luxuryCollection.map((item, i) => (
            <div
              key={item.id}
              className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`relative h-[420px] md:h-[520px] flex items-center justify-center bg-gradient-to-br ${item.gradient} [direction:ltr]`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.15),transparent_65%)]" />
                <BottleArt accent={item.accent} className="h-80 md:h-96 w-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 1 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="[direction:ltr]"
              >
                <h3 className="font-display text-3xl md:text-4xl text-ivory">{item.name}</h3>
                <p className="mt-5 text-ivory-soft/65 font-light leading-relaxed max-w-md">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="text-[10px] tracked-sm uppercase border hairline text-ivory-soft/70 px-3 py-1.5"
                    >
                      {ing}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <span className="flex items-center gap-2 text-[11px] tracked-sm uppercase text-champagne">
                    <PiClockLight size={16} /> Long-Lasting
                  </span>
                  <span className="flex items-center gap-2 text-[11px] tracked-sm uppercase text-champagne">
                    <PiPackageLight size={16} /> Premium Packaging
                  </span>
                </div>

                <a
                  href="#best-sellers"
                  className="inline-block mt-8 px-9 py-3.5 border border-champagne/70 text-ivory text-[12px] tracked-sm uppercase hover:bg-champagne hover:text-obsidian transition-colors duration-500"
                >
                  Discover the Piece
                </a>
              </motion.div>
            </div>
          ))}
        </div>
        <ArchDivider />
      </div>
    </section>
  );
}
