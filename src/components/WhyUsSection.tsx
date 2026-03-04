import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Asterisk } from "lucide-react";
import whyUsImg from "@/assets/why-us.jpg";

gsap.registerPlugin(ScrollTrigger);

const points = [
  { title: "Farm-Fresh Partnerships", desc: "Direct sourcing ensures authentic quality." },
  { title: "Multiple Processing Solutions", desc: "Fresh, Frozen, and Dehydrated under one roof." },
  { title: "Global Compliance", desc: "Meeting international food safety and export standards." },
  { title: "Sustainable Practices", desc: "Eco-friendly farming and responsible packaging." },
];

const WhyUsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(textRef.current, 
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }
    )
    .fromTo(imageRef.current, 
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, 
      "-=0.8"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-eco-dark overflow-hidden">
      <div className="w-full px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div ref={textRef}>
          <p className="font-body text-sm tracking-widest uppercase text-primary mb-2">🏰 Why Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-tight mb-10">
            Our Commitment to Excellence
          </h2>
          <div className="space-y-8">
            {points.map((pt) => (
              <div key={pt.title} className="border-b border-primary-foreground/10 pb-6 last:border-0">
                <div className="flex items-start gap-3">
                  <Asterisk className="w-6 h-6 text-eco-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display text-lg font-bold text-primary-foreground">{pt.title}</h4>
                    <p className="font-body text-sm text-primary-foreground/70 mt-1">{pt.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={imageRef}>
          <img src={whyUsImg} alt="Fresh vegetables in garden" className="rounded-2xl shadow-2xl w-full object-cover aspect-[16/10] max-h-[500px]" />
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
