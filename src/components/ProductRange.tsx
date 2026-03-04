import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import freshImg from "@/assets/fresh-produce.jpg";
import frozenImg from "@/assets/frozen-produce.jpg";
import dehydratedImg from "@/assets/dehydrated-produce.jpg";
import exportImg from "@/assets/export-solutions.jpg";

gsap.registerPlugin(ScrollTrigger);

const products = [
  { title: "Fresh Produce", desc: "Harvested at peak freshness and quality-checked to deliver natural taste and safety globally.", img: freshImg },
  { title: "Frozen Solutions", desc: "Frozen using IQF tech to retain flavor, color, and nutrients with extended shelf life.", img: frozenImg },
  { title: "Dehydrated Products", desc: "Shelf-stable and ideal for bulk buyers without compromising nutrition.", img: dehydratedImg },
  { title: "Custom Export Solutions", desc: "Tailored supply, labeling, and packaging to match your global market needs.", img: exportImg },
];

const ProductRange = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    gsap.fromTo(".product-range-card", 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );

    gsap.fromTo(".product-range-cta", 
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        delay: 0.5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="products" ref={containerRef} className="py-24 bg-primary overflow-hidden">
      <div className="w-full px-6 md:px-10 text-center">
        <p className="font-body text-sm tracking-widest uppercase text-primary-foreground/70 mb-2">🌿 Our Products Range</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-16">Our Product Range</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              className="product-range-card bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="p-6 text-left">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{p.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{p.desc}</p>
              </div>
              <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className="product-range-cta mt-14 inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/40 px-8 py-3.5 font-body font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
        >
          Explore All Products →
        </a>
      </div>
    </section>
  );
};

export default ProductRange;
