import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Heart, Star, Percent, Package, Truck, CalendarDays } from "lucide-react";
import { useLenis } from "@/hooks/useLenis";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

import hoodie from "@/assets/products/hoodie.jpg";
import scarf from "@/assets/products/scarf.jpg";
import pufferJacket from "@/assets/products/puffer-jacket.jpg";
import knitHat from "@/assets/products/knit-hat.jpg";
import lightweightPuffer from "@/assets/products/lightweight-puffer.jpg";
import gloves from "@/assets/products/gloves.jpg";
import sneakers from "@/assets/products/sneakers.jpg";
import denimJacket from "@/assets/products/denim-jacket.jpg";

const allProducts = [
  { id: "1", image: hoodie, name: "Loose Fit Hoodie", price: "$24.99", category: "Man Fashion", description: "Loose-fit sweatshirt hoodie in medium weight cotton-blend fabric with a generous, but not oversized silhouette. Jersey-lined, drawstring hood, dropped shoulders, long sleeves, and a kangaroo pocket. Wide ribbing at cuffs and hem. Soft, brushed inside.", images: [hoodie, hoodie, hoodie] },
  { id: "2", image: scarf, name: "Patterned Scarf", price: "$88.02", category: "Accessories", description: "Elegant patterned scarf crafted from premium wool blend. Soft texture with intricate patterns.", images: [scarf, scarf, scarf] },
  { id: "3", image: pufferJacket, name: "Relaxed Fit Cor Jacket", price: "$150.05", category: "Man Fashion", description: "Relaxed fit corduroy jacket with warm lining. Perfect for layering in cooler weather.", images: [pufferJacket, pufferJacket, pufferJacket] },
  { id: "4", image: knitHat, name: "Rib-Knit Hat", price: "$75.05", category: "Accessories", description: "Classic rib-knit hat in soft cotton blend. Comfortable and stylish for everyday wear.", images: [knitHat, knitHat, knitHat] },
  { id: "5", image: lightweightPuffer, name: "Lightweight Puffer JK", price: "$120.00", category: "Man Fashion", description: "Lightweight puffer jacket with down filling. Water-resistant outer shell.", images: [lightweightPuffer, lightweightPuffer, lightweightPuffer] },
  { id: "6", image: gloves, name: "Pack Cotton Hats", price: "$88.00", category: "Accessories", description: "Set of premium cotton hats in assorted colors. Breathable and comfortable.", images: [gloves, gloves, gloves] },
  { id: "7", image: denimJacket, name: "Denim Jacket", price: "$135.00", category: "Man Fashion", description: "Classic denim jacket with modern fit. Durable cotton denim with authentic wash.", images: [denimJacket, denimJacket, denimJacket] },
  { id: "8", image: sneakers, name: "Chunky Trainers", price: "$165.00", category: "Footwear", description: "Chunky sole trainers with mixed material upper. Comfortable cushioned insole.", images: [sneakers, sneakers, sneakers] },
];

const sizes = ["S", "L", "XL", "XXL", "O"];

const reviews = [
  {
    name: "Shahid Anwar",
    date: "13 Oct 2024",
    rating: 5,
    text: "\"NextGen's dedication to sustainability and ethical practices resonates strongly with today's consumers, positioning the brand as a responsible choice in the fashion world.\"",
    avatar: "",
  },
];

const ProductDetail = () => {
  useLenis();
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("S");
  const [selectedImage, setSelectedImage] = useState(0);
  const [favorited, setFavorited] = useState(false);

  const product = allProducts.find((p) => p.id === id);
  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.image,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart`, {
      description: `Size: ${selectedSize}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-20 px-6 lg:px-12">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <button onClick={() => navigate(-1)} className="hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>•</span>
            <span className="text-foreground">Product details</span>
          </div>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <div className="bg-secondary aspect-[3/4] overflow-hidden mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square bg-secondary overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? "border-foreground" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <span className="inline-block border border-border px-4 py-1.5 text-xs tracking-wider uppercase mb-4">
                {product.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold font-heading tracking-wide mb-2">
                {product.name}
              </h1>
              <p className="text-xl font-semibold mb-8">{product.price}</p>

              {/* Size Selector */}
              <div className="mb-8">
                <p className="text-sm font-medium mb-3">Select Size</p>
                <div className="flex gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                        selectedSize === size
                          ? "bg-foreground text-background"
                          : "bg-secondary text-foreground hover:bg-muted"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-foreground text-background py-3.5 text-sm font-medium tracking-wider uppercase hover:opacity-90 transition-opacity"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => setFavorited(!favorited)}
                  className="w-14 h-14 flex items-center justify-center border border-border hover:bg-secondary transition-colors"
                  aria-label="Add to wishlist"
                >
                  <Heart className={`w-5 h-5 ${favorited ? "fill-destructive text-destructive" : ""}`} />
                </button>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-3">Description & Fit</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Shipping */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Shipping</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Percent className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Discount</p>
                      <p className="text-sm font-medium">Disc 50%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Package</p>
                      <p className="text-sm font-medium">Regular Package</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Delivery Time</p>
                      <p className="text-sm font-medium">3-4 Working Days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarDays className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Estimation Arrive</p>
                      <p className="text-sm font-medium">10 - 12 October 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rating & Reviews */}
          <div className="mt-20">
            <h2 className="text-xl font-bold font-heading mb-8">Rating & Reviews</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="flex items-center gap-8">
                <div>
                  <span className="text-6xl font-bold font-heading">4,5</span>
                  <span className="text-2xl text-muted-foreground font-heading">/5</span>
                  <p className="text-sm text-muted-foreground mt-1">(50 New Reviews)</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-2">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs w-2">{star}</span>
                      <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-muted-foreground rounded-full"
                          style={{ width: star === 5 ? "70%" : star === 4 ? "20%" : star === 1 ? "8%" : "2%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-border p-6">
                {reviews.map((review, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-medium text-sm">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;
