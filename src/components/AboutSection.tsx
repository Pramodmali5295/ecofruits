import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle } from "lucide-react";
import aboutImg from "@/assets/tractor.jpg";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(imageRef.current, 
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }
    )
    .fromTo(contentRef.current, 
      { x: 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, 
      "-=0.8"
    );
  }, { scope: sectionRef });

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-background overflow-hidden">
      <div className="w-full px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div ref={imageRef}>
          <img src={aboutImg} alt="Modern tractor in a lush field" className="rounded-2xl shadow-xl w-full object-cover aspect-[16/10] max-h-[500px]" />
        </div>

        <div ref={contentRef}>
          <p className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-2">
            🏰 Eco Castle Agro Exports
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground leading-tight">
            Exporting Excellence<br />Empowering Lives
          </h2>
          <p className="mt-6 font-body text-muted-foreground leading-relaxed">
            At Eco Castle, we deliver nature's finest in three premium forms: <strong className="text-foreground">Fresh</strong>, <strong className="text-foreground">Frozen</strong>, and <strong className="text-foreground">Dehydrated</strong>. With a strong network of 300+ farmers and cutting-edge processing facilities, we ensure quality from farm to port.
          </p>

          <ul className="mt-8 space-y-4">
            {["Global Trade Expertise", "Trusted Farmer Network", "Tailored Export Solutions"].map((item) => (
              <li key={item} className="flex items-center gap-3 font-body text-foreground">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#products"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-foreground px-8 py-3 font-body font-semibold text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            Know More →
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
