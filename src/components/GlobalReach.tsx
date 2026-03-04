import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const countries = [
  { name: "UAE", code: "ae" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "USA", code: "us" },
  { name: "France", code: "fr" },
  { name: "Thailand", code: "th" },
  { name: "United Kingdom", code: "gb" },
  { name: "Singapore", code: "sg" },
  { name: "Canada", code: "ca" },
  { name: "Netherlands", code: "nl" },
  { name: "Vietnam", code: "vn" },
  { name: "Bangladesh", code: "bd" },
];

const GlobalReach = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    gsap.fromTo(".country-bubble", 
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-eco-light overflow-hidden">
      <div className="w-full px-6 md:px-10 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
          Global Presence
        </h2>
        <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-16">
          Bridging the gap between Indian fields and global markets. We proudly export to premium distributors in over 30+ countries, including:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {countries.map((country) => (
            <div
              key={country.name}
              className="country-bubble flex flex-col items-center gap-4 group cursor-default"
            >
              <div className="w-24 h-24 rounded-full bg-white shadow-lg border-2 border-white overflow-hidden flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <img
                  src={`https://flagcdn.com/w160/${country.code}.png`}
                  alt={`${country.name} flag`}
                  className="w-full h-full object-cover scale-125"
                />
              </div>
              <span className="font-body text-sm font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors">
                {country.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;
