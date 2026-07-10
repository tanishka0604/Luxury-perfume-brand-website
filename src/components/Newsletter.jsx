import { useState } from "react";
import { motion } from "framer-motion";
import { PiPaperPlaneTiltLight, PiCheckCircleLight } from "react-icons/pi";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3200);
  };

  return (
    <section className="relative py-24 md:py-28 bg-obsidian-soft overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(203,169,104,0.08),transparent_60%)]" />
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="block text-[11px] tracked uppercase mb-4 text-champagne"
        >
          Join the House
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="font-display text-3xl md:text-4xl text-ivory"
        >
          Be First to Know
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
          className="mt-4 text-sm text-ivory-soft/60 font-light"
        >
          Private previews, limited releases, and atelier stories — delivered rarely, always worth opening.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24 }}
          onSubmit={handleSubmit}
          className="mt-9 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent border hairline px-5 py-3.5 text-sm text-ivory placeholder:text-ivory-soft/35 outline-none focus:border-champagne transition-colors"
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="relative flex items-center justify-center gap-2 bg-champagne text-obsidian text-[12px] tracked-sm uppercase px-7 py-3.5 hover:bg-champagne-light transition-colors overflow-hidden"
          >
            {submitted ? (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
              >
                <PiCheckCircleLight size={16} /> Subscribed
              </motion.span>
            ) : (
              <span className="flex items-center gap-2">
                Subscribe <PiPaperPlaneTiltLight size={15} />
              </span>
            )}
          </motion.button>
        </motion.form>
        <p className="mt-4 text-[11px] text-ivory-soft/35">No spam, ever. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
