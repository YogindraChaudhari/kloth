import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import hoodie from "@/assets/products/hoodie.jpg";
import scarf from "@/assets/products/scarf.jpg";
import sneakers from "@/assets/products/sneakers.jpg";
import denimJacket from "@/assets/products/denim-jacket.jpg";
import knitHat from "@/assets/products/knit-hat.jpg";
import pufferJacket from "@/assets/products/puffer-jacket.jpg";

gsap.registerPlugin(ScrollTrigger);

const collections = [
  { name: "Jeans", images: [denimJacket, hoodie] },
  { name: "Hoodie", images: [hoodie, scarf], featured: true, subtitle: "Open with code and apply code get genius" },
  { name: "Bags", images: [knitHat, sneakers] },
  { name: "T-Shirts", images: [scarf, pufferJacket] },
  { name: "Sneakers", images: [sneakers, denimJacket] },
  { name: "Jacket", images: [pufferJacket, hoodie] },
];

const FeaturedCollections = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".collection-item", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-20 px-6 lg:px-12">
      <div className="container mx-auto">
        <h2 className="section-title mb-3">Featured Collections</h2>
        <p className="section-subtitle mb-12">
          New new collections of clothes, formal, informal and sportswear
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <div
              key={i}
              className={`collection-item relative overflow-hidden group cursor-pointer ${
                i === 1 ? "row-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${i === 1 ? "h-full" : "aspect-square"}`}>
                <img
                  src={col.images[0]}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/40 flex flex-col items-center justify-center">
                  <span className="text-background text-lg md:text-xl font-bold font-heading tracking-wider uppercase">
                    {col.name}
                  </span>
                  {col.featured && (
                    <>
                      <p className="text-background/70 text-xs mt-2 max-w-[200px] text-center">
                        {col.subtitle}
                      </p>
                      <button className="btn-outline border-background text-background mt-4 text-xs hover:bg-background hover:text-foreground">
                        Discover
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
