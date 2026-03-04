import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Shield, Sprout, Ship } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Globe, title: "Global Quality Standards", desc: "International-grade produce with strict safety compliance." },
  { icon: Shield, title: "Reliable Supply Chain", desc: "Timely, efficient sourcing and worldwide delivery." },
  { icon: Sprout, title: "Farmer-First Approach", desc: "Sustainably grown by 300+ empowered farmers." },
  { icon: Ship, title: "Custom Solutions", desc: "Flexible packaging and export-ready customization." },
];

const FeaturesStrip = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    gsap.fromTo(".feature-item", 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-primary py-16 overflow-hidden">
      <div className="w-full px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((f) => (
          <div
            key={f.title}
            className="feature-item flex flex-col items-center sm:items-start text-center sm:text-left gap-3"
          >
            <div className="w-14 h-14 rounded-full bg-primary-foreground/15 flex items-center justify-center">
              <f.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold text-primary-foreground">{f.title}</h3>
            <p className="font-body text-sm text-primary-foreground/75">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesStrip;
