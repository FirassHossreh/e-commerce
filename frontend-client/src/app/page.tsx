import { CategoryGrid } from "@/components/CategoryGrid";
import EcommercePage from "@/components/EcommercePage";
import { HeroSlider } from "@/components/HeroSlider";
import { Navbar } from "@/components/Navbar";
import { ProductSection } from "@/components/ProductSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSlider />
      <CategoryGrid />
      <ProductSection />
    </div>
  );
}
