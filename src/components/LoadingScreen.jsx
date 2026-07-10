import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-obsidian"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut", delay: 0.2 } }}
        >
          <svg width="140" height="150" viewBox="0 0 140 150" fill="none">
            {/* the arch — echoing the hero's floral arch */}
            <motion.path
              d="M15 140 V70 C15 30 45 8 70 8 C95 8 125 30 125 70 V140"
              stroke="#cba968"
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
            <motion.text
              x="70"
              y="98"
              textAnchor="middle"
              fontFamily="Playfair Display, serif"
              fontSize="22"
              letterSpacing="4"
              fill="#f6f1e7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              L
            </motion.text>
          </svg>
          <motion.div
            className="mt-5 font-body tracked text-[11px] text-ivory-soft/70 uppercase"
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.32em" }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            Lumière
          </motion.div>
          <motion.div
            className="mt-8 h-[1px] w-40 bg-white/10 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-champagne to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
