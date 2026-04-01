import { useEffect, useRef } from "react";
import gsap from "gsap";
import heroBanner from "@/assets/hero-banner.jpg";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current?.children || [], {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.3,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[90vh] mt-16 overflow-hidden">
      <img
        src={heroBanner}
        alt="Fashion editorial"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-foreground/30" />
      <div
        ref={textRef}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-background font-heading leading-tight">
          IN THE RIGHT OUTFIT
        </h2>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-wider text-background font-heading leading-tight mt-2">
          ANYTHING IS POSSIBLE
        </h2>
        <div className="flex gap-4 mt-10">
          <button className="btn-outline border-background text-background hover:bg-background hover:text-foreground">
            COLLECTIONS
          </button>
          <button className="btn-primary bg-background text-foreground hover:bg-background/90">
            SHOP NOW
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
