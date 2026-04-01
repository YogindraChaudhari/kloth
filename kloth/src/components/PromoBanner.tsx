import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import harfaCollection from "@/assets/harfa-collection.jpg";

gsap.registerPlugin(ScrollTrigger);

const PromoBanner = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".promo-left", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
      gsap.from(".promo-right", {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-16 px-6 lg:px-12">
      <div className="container mx-auto grid md:grid-cols-2 gap-6">
        <div className="promo-left relative overflow-hidden aspect-[4/3]">
          <img
            src={harfaCollection}
            alt="Autumn Collection"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="promo-right flex flex-col justify-center p-8 lg:p-16 bg-secondary">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
            Find your perfect look
          </p>
          <h3 className="text-2xl md:text-3xl font-bold font-heading uppercase tracking-wide mb-4">
            Harfa Style New on Paris
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempus pellentesque
            accumsan. Vestibulum viverra justo in tempus elementum.
          </p>
          <div className="mb-6">
            <p className="text-xs tracking-wider uppercase text-muted-foreground">Sales and Discount!</p>
            <p className="text-5xl font-bold font-heading mt-1">87%</p>
          </div>
          <button className="btn-outline self-start">Find the Store</button>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
