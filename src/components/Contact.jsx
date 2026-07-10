import { useState } from "react";
import { motion } from "framer-motion";
import {
  PiMapPinLight,
  PiPhoneLight,
  PiEnvelopeSimpleLight,
  PiInstagramLogoLight,
  PiFacebookLogoLight,
  PiTiktokLogoLight,
  PiPinterestLogoLight,
  PiPaperPlaneTiltLight,
  PiCheckCircleLight,
} from "react-icons/pi";
import SectionHeading from "./SectionHeading";

const info = [
  { icon: PiMapPinLight, label: "Boutique", value: "12 Rue de la Paix, 75002 Paris" },
  { icon: PiPhoneLight, label: "Phone", value: "+33 1 42 86 07 07" },
  { icon: PiEnvelopeSimpleLight, label: "Email", value: "atelier@lumiereparfums.com" },
];

const socials = [PiInstagramLogoLight, PiFacebookLogoLight, PiTiktokLogoLight, PiPinterestLogoLight];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-obsidian-soft">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="We'd Love to Hear From You"
          title="Get in"
          italic="Touch"
        />

        <div className="grid lg:grid-cols-5 gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col justify-between"
          >
            <div className="space-y-8">
              {info.map((it) => (
                <div key={it.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border hairline flex items-center justify-center text-champagne shrink-0">
                    <it.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] tracked-sm uppercase text-ivory-soft/45">{it.label}</p>
                    <p className="text-sm text-ivory mt-1 font-light">{it.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-[10px] tracked-sm uppercase text-ivory-soft/45 mb-4">Follow the House</p>
              <div className="flex gap-3">
                {socials.map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="w-10 h-10 rounded-full border hairline flex items-center justify-center text-ivory hover:text-obsidian hover:bg-champagne hover:border-champagne transition-colors duration-300"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-panel p-8 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-[10px] tracked-sm uppercase text-ivory-soft/45">Name</label>
                <input
                  required
                  type="text"
                  className="w-full mt-2 bg-transparent border-b hairline pb-2.5 text-sm text-ivory outline-none focus:border-champagne transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] tracked-sm uppercase text-ivory-soft/45">Email</label>
                <input
                  required
                  type="email"
                  className="w-full mt-2 bg-transparent border-b hairline pb-2.5 text-sm text-ivory outline-none focus:border-champagne transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] tracked-sm uppercase text-ivory-soft/45">Subject</label>
              <input
                type="text"
                className="w-full mt-2 bg-transparent border-b hairline pb-2.5 text-sm text-ivory outline-none focus:border-champagne transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] tracked-sm uppercase text-ivory-soft/45">Message</label>
              <textarea
                required
                rows={4}
                className="w-full mt-2 bg-transparent border-b hairline pb-2.5 text-sm text-ivory outline-none focus:border-champagne transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 bg-champagne text-obsidian text-[12px] tracked-sm uppercase px-8 py-3.5 hover:bg-champagne-light transition-colors"
            >
              {sent ? (
                <>
                  <PiCheckCircleLight size={16} /> Message Sent
                </>
              ) : (
                <>
                  Send Message <PiPaperPlaneTiltLight size={15} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
