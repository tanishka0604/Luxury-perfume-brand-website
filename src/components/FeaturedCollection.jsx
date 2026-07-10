import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { featuredPerfumes } from "../data/products";

export default function FeaturedCollection() {
  return (
    <section id="collection" className="relative py-24 md:py-32 bg-obsidian">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeading
          eyebrow="The Signature Edit"
          title="Featured"
          italic="Collection"
          subtitle="Six expressions of the house, each distilled from rare raw materials sourced across four continents."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredPerfumes.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
