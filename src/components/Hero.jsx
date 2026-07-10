import { motion } from "framer-motion";
import { PiArrowDownLight } from "react-icons/pi";

export default function Hero() {
  return (
    <section id="home" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/flower-arc-poster.jpg"
      >
        <source src="/flower-arc.mp4" type="video/mp4" />
      </video>

      {/* Soft luxury gradient — kept light so the film reads fully, with just
          enough depth at the very top/bottom for the navbar and scroll cue */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-obsidian/10 to-obsidian/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/35 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="tracked text-[11px] md:text-xs uppercase text-champagne-light/90 mb-6 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]"
        >
          The Maison Lumière
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[13vw] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.4rem] text-ivory max-w-5xl [text-shadow:0_4px_28px_rgba(0,0,0,0.55)]"
        >
          Where Luxury <span className="font-serif-italic text-gradient-gold">Meets</span> Fragrance
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-7 max-w-md md:max-w-lg text-sm md:text-base text-ivory-soft/90 font-light tracking-wide [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]"
        >
          Discover timeless scents crafted for unforgettable moments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25 }}
          className="mt-11 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#collection"
            className="group relative overflow-hidden px-9 py-3.5 border border-champagne/70 text-ivory text-[12px] tracked-sm uppercase transition-colors duration-500 hover:text-obsidian"
          >
            <span className="absolute inset-0 -translate-x-full bg-champagne transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative">Explore Collection</span>
          </a>
          <a
            href="#best-sellers"
            className="px-9 py-3.5 bg-champagne text-obsidian text-[12px] tracked-sm uppercase hover:bg-champagne-light transition-colors duration-500"
          >
            Shop Now
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 inset-x-0 flex flex-col items-center gap-2 text-ivory-soft/70"
      >
        <span className="text-[10px] tracked uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <PiArrowDownLight size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
