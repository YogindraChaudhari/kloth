import { useState } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: string;
  originalPrice?: string;
  colors?: string[];
  isFavorited?: boolean;
}

const ProductCard = ({
  id,
  image,
  name,
  price,
  originalPrice,
  colors = [],
  isFavorited = false,
}: ProductCardProps) => {
  const [favorited, setFavorited] = useState(isFavorited);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, size: "S", image, quantity: 1 });
    toast.success(`${name} added to cart`, { description: "Size: S" });
  };

  return (
    <Link to={`/product/${id}`} className="group relative block">
      <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setFavorited(!favorited); }}
          className="absolute top-3 right-3 p-2 transition-opacity hover:opacity-70"
          aria-label="Add to wishlist"
        >
          <Heart className={`w-5 h-5 ${favorited ? "fill-destructive text-destructive" : "text-foreground"}`} />
        </button>
        {/* Add to Cart on hover */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-foreground text-background text-xs font-medium tracking-wider uppercase py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          Add to Cart
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h3 className="text-xs font-medium tracking-wider uppercase">{name}</h3>
          {colors.length > 0 && (
            <div className="flex gap-1.5 mt-2">
              {colors.map((color, i) => (
                <span
                  key={i}
                  className="w-3 h-3 rounded-full border border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="text-right">
          <span className="text-sm font-medium">{price}</span>
          {originalPrice && (
            <span className="block text-xs text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
