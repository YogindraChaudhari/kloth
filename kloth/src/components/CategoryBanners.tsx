import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import menImg from "@/assets/category-men.jpg";
import womenImg from "@/assets/category-women.jpg";
import kidsImg from "@/assets/category-kids.jpg";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { name: "Men", image: menImg },
  { name: "Women", image: womenImg },
  { name: "Kids", image: kidsImg },
];

const CategoryBanners = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cat-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-20 px-6 lg:px-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.name} className="cat-card relative overflow-hidden group cursor-pointer aspect-[3/4]">
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-foreground/30" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-background uppercase tracking-wider">
                {cat.name}
              </h3>
              <button className="mt-3 text-xs tracking-widest uppercase text-background border-b border-background pb-1 hover:opacity-70 transition-opacity">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryBanners;
