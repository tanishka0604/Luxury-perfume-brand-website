import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, italic, subtitle, light = false }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16 px-6">
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`block text-[11px] tracked uppercase mb-4 ${light ? "text-gold-deep" : "text-champagne"}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className={`font-display text-3xl md:text-5xl ${light ? "text-obsidian" : "text-ivory"}`}
      >
        {title} {italic && <span className="font-serif-italic text-gradient-gold">{italic}</span>}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className={`mt-4 text-sm font-light ${light ? "text-obsidian/60" : "text-ivory-soft/60"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
