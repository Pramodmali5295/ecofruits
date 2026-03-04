import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import turmericImg from "@/assets/turmeric.png";
import cuminImg from "@/assets/cumin.png";
import cardamomImg from "@/assets/cardamom.png";
import blackpepperImg from "@/assets/blackpepper.png";
import cinnamonImg from "@/assets/cinnamon.png";
import clovesImg from "@/assets/cloves.png";

gsap.registerPlugin(ScrollTrigger);

const spices = [
    { name: "Turmeric", desc: "Premium golden turmeric with high curcumin content.", img: turmericImg },
    { name: "Cumin Seeds", desc: "Aromatic and earthy jeera seeds for authentic flavoring.", img: cuminImg },
    { name: "Green Cardamom", desc: "Floral and intense pods sourced from the spice hills.", img: cardamomImg },
    { name: "Black Pepper", desc: "The king of spices, known for its bold heat and aroma.", img: blackpepperImg },
    { name: "Cinnamon", desc: "Sweet and woody sticks, perfect for exports.", img: cinnamonImg },
    { name: "Cloves", desc: "Pungent and intense spice with high oil content.", img: clovesImg },
];

const SpicesGallery = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        ScrollTrigger.refresh();
        
        // Header animation
        gsap.fromTo(headerRef.current, 
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 90%",
                }
            }
        );

        // Infinite Slider Logic
        const slider = sliderRef.current;
        if (slider) {
            const totalWidth = slider.scrollWidth / 2; // We double the array for seamless loop
            
            gsap.to(slider, {
                x: -totalWidth,
                duration: 30, // Adjust speed here
                ease: "none",
                repeat: -1,
                modifiers: {
                    x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
                }
            });

            // Pause on hover
            slider.addEventListener("mouseenter", () => gsap.getTweensOf(slider).forEach(t => t.pause()));
            slider.addEventListener("mouseleave", () => gsap.getTweensOf(slider).forEach(t => t.resume()));
        }
    }, { scope: containerRef });

    // Double the spices for seamless loop
    const doubledSpices = [...spices, ...spices];

    return (
        <section id="spices-gallery" ref={containerRef} className="py-24 bg-eco-dark text-white overflow-hidden">
            <div className="w-full">
                <div ref={headerRef} className="text-center mb-16 px-6 md:px-10">
                    <p className="font-body text-sm tracking-widest uppercase text-eco-gold mb-2">✨ Authentic Flavors</p>
                    <h2 className="font-display text-3xl md:text-5xl font-bold">Indian Spices Treasure</h2>
                    <p className="mt-4 font-body text-primary-foreground/60 max-w-2xl mx-auto italic">
                        "Exploring the heritage of Indian spices, delivered fresh from farm to the world."
                    </p>
                </div>

                {/* Infinite Slider Wrapper */}
                <div className="relative flex whitespace-nowrap overflow-hidden">
                    <div 
                        ref={sliderRef}
                        className="flex gap-4 px-4 py-8"
                    >
                        {doubledSpices.map((spice, index) => (
                            <div
                                key={`${spice.name}-${index}`}
                                className="spice-card flex-shrink-0 group relative w-48 h-48 lg:w-64 lg:h-64 overflow-hidden rounded-2xl cursor-pointer shadow-xl"
                            >
                                <img
                                    src={spice.img}
                                    alt={spice.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-left">
                                    <h4 className="font-display text-xl font-bold text-eco-gold">{spice.name}</h4>
                                    <p className="font-body text-xs mt-2 text-white/90 line-clamp-2">{spice.desc}</p>
                                </div>
                                <div className="absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase text-white/40 group-hover:text-eco-gold transition-colors">
                                    Export Quality
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpicesGallery;
