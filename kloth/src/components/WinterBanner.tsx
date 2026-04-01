import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";
import winterBanner from "@/assets/winter-banner.jpg";

gsap.registerPlugin(ScrollTrigger);

const WinterBanner = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="px-6 lg:px-12 pb-16">
      <div className="container mx-auto relative overflow-hidden aspect-[2.5/1]">
        <img
          src={winterBanner}
          alt="Wear to Winter"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/20" />
        <div className="absolute top-6 left-6">
          <h3 className="text-xl md:text-2xl font-bold font-heading text-background tracking-wider uppercase">
            Wear to Winter
          </h3>
          <div className="flex gap-4 mt-2 text-xs tracking-wider text-background/70 uppercase">
            <span>60 Models</span>
            <span>Winter</span>
            <span>Spring</span>
          </div>
        </div>
        <button
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-background/30 backdrop-blur-sm flex items-center justify-center hover:bg-background/50 transition-colors"
          aria-label="Play video"
        >
          <Play className="w-6 h-6 text-background ml-1" />
        </button>
        <button className="absolute bottom-6 right-6 btn-primary text-xs">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default WinterBanner;
