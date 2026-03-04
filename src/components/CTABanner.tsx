import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ctaBg from "@/assets/cta-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const CTABanner = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    // Parallax background
    gsap.to(bgRef.current, {
      y: "15%",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Content reveal
    gsap.fromTo(contentRef.current, 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: `url(${ctaBg})`, height: '130%', top: '-15%' }} 
      />
      <div className="absolute inset-0 bg-eco-dark/75" />

      <div ref={contentRef} className="relative z-10 w-full px-6 md:px-10 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground italic leading-tight max-w-3xl mx-auto">
          Looking for a Trusted Export Partner?
        </h2>
        <p className="mt-6 font-body text-lg text-primary-foreground/80 max-w-xl mx-auto">
          Our expertise in sourcing, processing, and shipping ensures top-quality products delivered on time, every time.
        </p>
        <a
          href="/contact"
          className="mt-10 inline-flex rounded-full bg-eco-gold px-10 py-4 font-body font-bold text-accent-foreground hover:opacity-90 transition-opacity text-lg"
        >
          Start Your Order
        </a>
      </div>
    </section>
  );
};

export default CTABanner;
