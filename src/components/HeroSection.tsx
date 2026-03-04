import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@/assets/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const container = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    // Entrance Animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.fromTo(bgRef.current, { scale: 1.2 }, { scale: 1, duration: 2 })
      .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, "-=1.5")
      .fromTo(titleRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, "-=0.8")
      .fromTo(textRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, "-=0.8")
      .fromTo(buttonsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.8");

    // Parallax Effect on Scroll
    gsap.to(bgRef.current, {
      y: "20%",
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, { scope: container });

  return (
    <section
      id="home"
      ref={container}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})`, height: '130%', top: '-15%' }}
      />
      <div className="absolute inset-0 bg-eco-dark/70" />

      <div className="relative z-10 w-full px-6 md:px-10 py-32 text-center">
        <div ref={subtitleRef} className="mb-6">
          <span className="font-display text-eco-gold font-black text-lg md:text-2xl tracking-[0.3em] md:tracking-[0.5em] uppercase drop-shadow-lg">
            Eco Castle Agro Exports
          </span>
        </div>

        <h1
          ref={titleRef}
          className="font-display text-4xl md:text-7xl lg:text-8xl font-black text-primary-foreground leading-tight md:leading-none drop-shadow-2xl max-w-5xl mx-auto"
        >
          Your Global Partner for Premium Produce
        </h1>

        <p
          ref={textRef}
          className="mt-6 font-body text-base md:text-xl text-primary-foreground/80 max-w-2xl mx-auto"
        >
          Welcome to Eco Castle Agro Exports, your trusted partner in global Agri-trade.
          Based in India — one of the world's most fertile agricultural regions.
        </p>

        <div
          ref={buttonsRef}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#products"
            className="rounded-full bg-primary px-8 py-3.5 font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Explore Our Products
          </a>
          <a
            href="/contact"
            className="rounded-full border-2 border-primary-foreground/40 px-8 py-3.5 font-body font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
