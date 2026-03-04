import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import certApeda from "@/assets/cert-apeda.png";
import certFssai from "@/assets/cert-fssai.png";
import certHaccp from "@/assets/cert-haccp.png";
import certHalal from "@/assets/cert-halal.png";
import certIso from "@/assets/cert-iso.png";

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  { name: "APEDA", img: certApeda },
  { name: "FSSAI", img: certFssai },
  { name: "HACCP Certified", img: certHaccp },
  { name: "Halal Certified", img: certHalal },
  { name: "ISO 9001:2015", img: certIso },
];

const Certifications = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollTrigger.refresh();

    gsap.fromTo(".cert-header", 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        }
      }
    );

    gsap.fromTo(".cert-card", 
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-background overflow-hidden">
      <div className="w-full px-6 md:px-10 text-center">
        <div className="cert-header">
          <p className="font-body text-sm tracking-widest uppercase text-primary mb-2">
            🏅 Quality Assurance
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Certifications
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-2xl mx-auto mb-16">
            We adhere to the highest international food safety and quality standards.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="cert-card bg-card rounded-2xl border border-border p-6 flex flex-col items-center justify-center gap-4 hover:shadow-lg transition-shadow"
            >
              <img
                src={cert.img}
                alt={`${cert.name} certification`}
                className="w-24 h-24 object-contain"
              />
              <span className="font-body text-xs font-bold tracking-wider uppercase text-muted-foreground">
                {cert.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
