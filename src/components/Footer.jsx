import { PiInstagramLogoLight, PiFacebookLogoLight, PiTiktokLogoLight, PiPinterestLogoLight } from "react-icons/pi";

const columns = [
  {
    title: "Explore",
    links: ["Home", "Collection", "Best Sellers", "About", "Reviews", "Contact"],
  },
  {
    title: "Client Care",
    links: ["Shipping & Returns", "Track Order", "Gift Cards", "FAQs"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  },
];

const socials = [PiInstagramLogoLight, PiFacebookLogoLight, PiTiktokLogoLight, PiPinterestLogoLight];

export default function Footer() {
  return (
    <footer className="relative bg-obsidian border-t hairline pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 md:gap-8 pb-16">
          <div>
            <a href="#home" className="font-display text-2xl tracked text-ivory">
              LUMI<span className="text-champagne">È</span>RE
            </a>
            <p className="mt-5 text-sm text-ivory-soft/50 font-light leading-relaxed max-w-xs">
              A maison of rare, uncompromising fragrance — crafted in small batches for those who
              notice the difference.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-full border hairline flex items-center justify-center text-ivory-soft/70 hover:text-obsidian hover:bg-champagne hover:border-champagne transition-colors duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] tracked-sm uppercase text-champagne mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ivory-soft/55 hover:text-ivory transition-colors font-light"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gold-divider" />

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] text-ivory-soft/35">
            © {new Date().getFullYear()} Lumière Parfums. All rights reserved.
          </p>
          <p className="text-[11px] text-ivory-soft/35 font-serif-italic">Crafted with rare intent.</p>
        </div>
      </div>
    </footer>
  );
}
