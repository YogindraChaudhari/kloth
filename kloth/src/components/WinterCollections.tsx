import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "./ProductCard";

import hoodie from "@/assets/products/hoodie.jpg";
import scarf from "@/assets/products/scarf.jpg";
import pufferJacket from "@/assets/products/puffer-jacket.jpg";
import knitHat from "@/assets/products/knit-hat.jpg";
import lightweightPuffer from "@/assets/products/lightweight-puffer.jpg";
import gloves from "@/assets/products/gloves.jpg";
import sneakers from "@/assets/products/sneakers.jpg";
import denimJacket from "@/assets/products/denim-jacket.jpg";

gsap.registerPlugin(ScrollTrigger);

const products = [
  { id: "1", image: hoodie, name: "Loose Fit Hoodie", price: "$120.99", originalPrice: "$200.00", colors: ["#000", "#1a1a2e", "#4a4a4a"], isFavorited: true },
  { id: "2", image: scarf, name: "Patterned Scarf", price: "$88.02", originalPrice: "$100.00", colors: ["#8B7355", "#4a4a4a"] },
  { id: "3", image: pufferJacket, name: "Relaxed Fit Cor Jacket", price: "$150.05", originalPrice: "$200.00", colors: ["#1a1a2e", "#000"] },
  { id: "4", image: knitHat, name: "Rib-Knit Hat", price: "$75.05", originalPrice: "$95.00" },
  { id: "5", image: lightweightPuffer, name: "Lightweight Puffer JK", price: "$120.00", colors: ["#000"] },
  { id: "6", image: gloves, name: "Pack Cotton Hats", price: "$88.00", colors: ["#8B7355", "#1a1a2e", "#4682B4"] },
  { id: "7", image: denimJacket, name: "Denim Jacket", price: "$135.00", colors: ["#1a1a2e"] },
  { id: "8", image: sneakers, name: "Chunky Trainers", price: "$165.00", colors: ["#fff", "#000"] },
];

const WinterCollections = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6 lg:px-12">
      <div className="container mx-auto">
        <h2 className="section-title mb-3">Winter Collections</h2>
        <p className="section-subtitle mb-12">
          Let us love winter for it is the spring of genius
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="btn-outline">Load More Products</button>
        </div>
      </div>
    </section>
  );
};

export default WinterCollections;
