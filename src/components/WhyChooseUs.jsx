import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  PiSealCheckLight,
  PiClockLight,
  PiTruckLight,
  PiGiftLight,
  PiShieldCheckLight,
  PiArrowCounterClockwiseLight,
} from "react-icons/pi";

const features = [
  { icon: PiSealCheckLight, title: "100% Original", desc: "Sourced directly from the maison, never grey market." },
  { icon: PiClockLight, title: "Long Lasting", desc: "8–12 hour wear from a single application." },
  { icon: PiTruckLight, title: "Free Shipping", desc: "Complimentary worldwide delivery, fully insured." },
  { icon: PiGiftLight, title: "Luxury Packaging", desc: "Hand-finished boxes, ready to gift." },
  { icon: PiShieldCheckLight, title: "Secure Payment", desc: "Encrypted checkout, every transaction protected." },
  { icon: PiArrowCounterClockwiseLight, title: "Easy Returns", desc: "30-day no-questions returns policy." },
];

const stats = [
  { value: 25, suffix: "+", label: "Years of Craft" },
  { value: 120, suffix: "K", label: "Happy Clients" },
  { value: 48, suffix: "", label: "Rare Ingredients" },
  { value: 99, suffix: "%", label: "Satisfaction Rate" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-4xl md:text-5xl text-gradient-gold">
      {display}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32 bg-obsidian-soft overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="block text-[11px] tracked uppercase mb-4 text-champagne">The Difference</span>
          <h2 className="font-display text-3xl md:text-5xl text-ivory">
            Why Choose <span className="font-serif-italic text-gradient-gold">Lumière</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] mb-24">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="bg-obsidian-soft p-8 md:p-10 group hover:bg-obsidian transition-colors duration-500"
            >
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 rounded-full border hairline flex items-center justify-center text-champagne mb-5 group-hover:border-champagne transition-colors"
              >
                <f.icon size={26} />
              </motion.div>
              <h3 className="font-display text-lg text-ivory mb-2">{f.title}</h3>
              <p className="text-sm text-ivory-soft/55 font-light leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-2 text-[11px] tracked-sm uppercase text-ivory-soft/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
