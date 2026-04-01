import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold font-heading tracking-tight mb-4">KLOTH</h2>
            <p className="text-sm text-primary-foreground/60 leading-relaxed mb-6 max-w-sm">
              Get newsletter early updates for upcoming products and best offers and
              discount for all items.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent border border-primary-foreground/30 px-4 py-3 text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/60"
              />
              <button className="bg-primary-foreground text-primary px-6 py-3 text-sm font-medium tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center gap-2">
                Submit <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">Product</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              {["T-Shirt", "Hoodie", "Jacket", "Jeans", "Hand Bags", "Sneakers"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">Categories</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              {["Men", "Women", "Kids", "Gift", "Collection", "New Arrivals"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">Help</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              {["Customer Service", "My Account", "Find a Store", "Legal & Privacy", "Contact", "Cookie Notice"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-xs text-primary-foreground/40 tracking-wider">
            © 2026 KLOTH. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
