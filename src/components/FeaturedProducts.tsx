import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import onionImg from "@/assets/onion.png";
import chilliImg from "@/assets/chilli.png";
import pomegranateImg from "@/assets/pomegranate.png";
import watermelonImg from "@/assets/watermelon.png";
import muskmelonImg from "@/assets/muskmelon.png";
import spicesImg from "@/assets/spices-all.png";

gsap.registerPlugin(ScrollTrigger);

const featuredProducts = [
    { name: "Red Onion", desc: "Fresh, pungent, and high-quality red onions sourced from the best farms.", img: onionImg },
    { name: "Green Chilli", desc: "Pungent and vibrant green chillies, sorted for heat and freshness.", img: chilliImg },
    { name: "Pomegranate", desc: "Premium grade pomegranates with juicy seeds and brilliant red color.", img: pomegranateImg },
    { name: "Muskmelon", desc: "Aromatic and sweet muskmelons with perfect texture and ripeness.", img: muskmelonImg },
    { name: "Indian Spices", desc: "A rich collection of authentic Indian spices for global culinary excellence.", img: spicesImg },
    { name: "Premium Watermelon", desc: "Sweet, juicy, and refreshing premium watermelons, perfect for fresh export.", img: "/fruit1.jfif" },
    { name: "Fresh Anjeer (Figs)", desc: "Soft, sweet, and highly nutritious fresh figs (Anjeer) sourced directly from the best orchards.", img: "/fruit2.jfif" },
    { name: "Export Quality Grapes", desc: "Top-grade green and black grapes, known for their sweetness and firm texture.", img: "/fruit3.jfif" },
    { name: "Premium Cantaloupe", desc: "Sweet and aromatic cantaloupes, carefully selected for export-quality sweetness and texture.", img: "/fruit4.jpeg" },
    { name: "Fresh Strawberries", desc: "Hand-picked, juicy, and vibrant red strawberries, sorted for maximum freshness and flavor.", img: "/fruit5.jfif" },
    { name: "Premium Cavendish Banana", desc: "High-quality Cavendish bananas, harvested at the peak of ripeness for perfect taste.", img: "/Banana.jfif" },
    { name: "Long Grain Basmati Rice", desc: "Aromatic, extra-long grain Basmati rice, aged to perfection for superior quality.", img: "/rice.jfif" },
];

const FeaturedProducts = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Refresh ScrollTrigger after a short delay to account for image loading
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        // Animate Header
        gsap.fromTo(headerRef.current, 
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 90%",
                    toggleActions: "play none none none"
                }
            }
        );

        // Staggered Cards Animation
        gsap.fromTo(".product-card", 
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                immediateRender: false,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );

        return () => clearTimeout(timer);
    }, { scope: containerRef });

    return (
        <section id="featured-products" ref={containerRef} className="py-24 bg-background">
            <div className="w-full px-6 md:px-10">
                <div ref={headerRef} className="text-center mb-16">
                    <p className="font-body text-sm tracking-widest uppercase text-primary mb-2">💎 Premium Selection</p>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Our Top Commodities</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map((product) => (
                        <div
                            key={product.name}
                            className="product-card group relative overflow-hidden rounded-3xl bg-secondary transition-all duration-500 hover:-translate-y-2 mb-4"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="font-display text-2xl font-bold text-foreground mb-3">{product.name}</h3>
                                <p className="font-body text-muted-foreground leading-relaxed">{product.desc}</p>
                            </div>
                            <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold uppercase px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                Export Quality
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
