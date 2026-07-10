import { motion } from "framer-motion";

// The recurring "arch" motif — a nod to the flower-arch film — used to seam sections together.
export default function ArchDivider({ flip = false, label }) {
  return (
    <div className={`relative flex justify-center py-10 md:py-14 ${flip ? "rotate-180" : ""}`}>
      <motion.svg
        width="180"
        height="60"
        viewBox="0 0 180 60"
        fill="none"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1 }}
      >
        <motion.path
          d="M2 2 C2 40 40 58 90 58 C140 58 178 40 178 2"
          stroke="#cba968"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <circle cx="90" cy="58" r="2.2" fill="#cba968" />
      </motion.svg>
      {label && (
        <span className={`absolute top-full mt-1 text-[10px] tracked text-champagne/70 uppercase ${flip ? "rotate-180" : ""}`}>
          {label}
        </span>
      )}
    </div>
  );
}
