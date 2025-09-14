"use client";

import { useTranslation } from "react-i18next";
import {
  Search,
  ShoppingCart,
  User,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HeroSlider } from "./HeroSlider";
import { CategoryGrid } from "./CategoryGrid";
import { LanguageSelector } from "./LanguageSelector";

// Product data type
interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

// Sample product data
const products: Record<string, Product[]> = {
  "Kategori A": [
    {
      id: 1,
      name: "Premium Akıllı Telefon",
      description:
        "Son teknoloji işlemci ve kamera sistemi ile donatılmış akıllı telefon",
      price: "15.999 ₺",
      image: "/placeholder.svg",
    },
    {
      id: 2,
      name: "Kablosuz Kulaklık",
      description: "Gürültü önleyici teknoloji ile üstün ses kalitesi",
      price: "2.499 ₺",
      image: "/placeholder.svg",
    },
  ],
  "Kategori B": [
    {
      id: 3,
      name: "Gaming Laptop",
      description: "Yüksek performanslı grafik kartı ile oyun deneyimi",
      price: "25.999 ₺",
      image: "/placeholder.svg",
    },
    {
      id: 4,
      name: "Akıllı Saat",
      description: "Sağlık takibi ve fitness özellikleri ile akıllı saat",
      price: "3.299 ₺",
      image: "/placeholder.svg",
    },
  ],
  "Kategori C": [
    {
      id: 5,
      name: "4K Akıllı TV",
      description: "Ultra HD çözünürlük ve akıllı TV özellikleri",
      price: "12.999 ₺",
      image: "/placeholder.svg",
    },
  ],
  "Kategori D": [
    {
      id: 6,
      name: "Drone Kamera",
      description: "Profesyonel hava çekimi için 4K kameralı drone",
      price: "8.499 ₺",
      image: "/placeholder.svg",
    },
  ],
};

// Product Card Component
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { t } = useTranslation();

  const handleWhatsAppClick = () => {
    const message = `Merhaba! ${product.name} ürünü hakkında bilgi almak istiyorum.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/TELEFONNUMARASI?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <Card className="group transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10 bg-card border border-border">
      <CardContent className="p-6">
        <div className="aspect-square w-full mb-4 bg-secondary rounded-lg flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            {product.price}
          </span>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-cta hover:bg-cta/90 text-cta-foreground"
            size="sm"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            {t("whatsapp")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// All Products Grid Component
const AllProductsGrid: React.FC = () => {
  const { t } = useTranslation();

  // Flatten all products into one array
  const allProducts = Object.values(products).flat();

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-primary text-center mb-12">
          {t("featured_products")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main E-commerce Page Component
const EcommercePage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">
                  T
                </span>
              </div>
              <span className="ml-3 text-xl font-bold text-foreground">
                TechStore
              </span>
            </div>

            {/* Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                {t("nav_home")}
              </a>

              {/* Categories Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-foreground hover:text-primary transition-colors gap-1"
                  >
                    {t("nav_categories")}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-background border border-border">
                  <DropdownMenuItem className="cursor-pointer">
                    <a href="#" className="w-full">
                      {t("category_a")}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <a href="#" className="w-full">
                      {t("category_b")}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <a href="#" className="w-full">
                      {t("category_c")}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <a href="#" className="w-full">
                      {t("category_d")}
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                {t("nav_about")}
              </a>
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                {t("nav_contact")}
              </a>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2">
              <LanguageSelector />
              <Button variant="ghost" size="icon">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Slider */}
      <HeroSlider />

      {/* Category Grid */}
      <CategoryGrid />

      {/* All Products Grid */}
      <AllProductsGrid />

      {/* Footer */}
      <footer className="bg-secondary py-12 px-6">
        <div className="container mx-auto text-center">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">
              T
            </span>
          </div>
          <p className="text-muted-foreground">
            © 2024 TechStore. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EcommercePage;
