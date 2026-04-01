import { Search, ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";

const navLinks = ["Men's", "Women's", "Kid's", "Accessories", "Gifts"];

const Header = () => {
  const { totalCount } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 lg:px-12">
        <Link to="/" className="text-2xl md:text-3xl font-bold tracking-tight font-heading">
          KLOTH
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              className={`text-sm tracking-wide transition-colors hover:text-foreground ${
                i === 0 ? "text-foreground underline underline-offset-8" : "text-muted-foreground"
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:opacity-70 transition-opacity" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:opacity-70 transition-opacity relative" aria-label="Cart">
            <ShoppingCart className="w-5 h-5" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-foreground text-background text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
          <button className="p-2 hover:opacity-70 transition-opacity" aria-label="Account">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
