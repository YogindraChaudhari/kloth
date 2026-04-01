import { useLenis } from "@/hooks/useLenis";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WinterCollections from "@/components/WinterCollections";
import PromoBanner from "@/components/PromoBanner";
import WinterBanner from "@/components/WinterBanner";
import FeaturedCollections from "@/components/FeaturedCollections";
import CategoryBanners from "@/components/CategoryBanners";
import Footer from "@/components/Footer";

const Index = () => {
  useLenis();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <WinterCollections />
      <PromoBanner />
      <WinterBanner />
      <FeaturedCollections />
      <CategoryBanners />
      <Footer />
    </div>
  );
};

export default Index;
