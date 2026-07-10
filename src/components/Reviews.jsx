import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { PiStarFill, PiSealCheckFill, PiQuotes } from "react-icons/pi";
import SectionHeading from "./SectionHeading";
import { reviews } from "../data/products";

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-obsidian-soft">
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="Client Voices"
          title="What Our Clients"
          italic="Say"
          subtitle="Real words from those who wear the house every day."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={24}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".reviews-pagination" }}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="!pb-4"
        >
          {reviews.map((r) => (
            <SwiperSlide key={r.id} className="h-auto">
              <div className="glass-panel h-full p-8 md:p-9 flex flex-col">
                <PiQuotes className="text-champagne/50" size={28} />
                <div className="flex items-center gap-1 mt-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <PiStarFill key={i} size={13} className={i < r.rating ? "text-champagne" : "text-white/15"} />
                  ))}
                </div>
                <p className="mt-4 text-sm text-ivory-soft/75 font-light leading-relaxed flex-1">
                  {r.text}
                </p>
                <div className="flex items-center gap-3 mt-7 pt-6 border-t hairline">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center font-display text-sm text-obsidian bg-gradient-to-br from-champagne-light to-gold">
                    {initials(r.name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-ivory">{r.name}</span>
                      {r.verified && <PiSealCheckFill className="text-champagne" size={14} />}
                    </div>
                    <span className="text-[11px] text-ivory-soft/45">{r.location}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="reviews-pagination flex justify-center gap-2 mt-8" />
      </div>
    </section>
  );
}
