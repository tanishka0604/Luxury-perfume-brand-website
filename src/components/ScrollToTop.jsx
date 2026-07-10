import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PiArrowUpLight } from "react-icons/pi";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 10 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 left-6 z-[60] w-11 h-11 rounded-full glass-panel flex items-center justify-center text-ivory hover:text-champagne"
        >
          <PiArrowUpLight size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
