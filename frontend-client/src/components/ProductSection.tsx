"use client";

import { useTranslation } from "react-i18next";
import { ProductCard } from "./ProductCard";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    description:
      "Son teknoloji A17 Pro çip ile güçlendirilmiş premium akıllı telefon. Profesyonel fotoğrafçılık ve video çekimi için ideal.",
    price: "₺45.999",
    originalPrice: "₺49.999",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
    rating: 4.8,
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    description:
      "M3 Max çip ile donatılmış profesyonel dizüstü bilgisayar. Video editörleri ve geliştiriciler için mükemmel performans.",
    price: "₺89.999",
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
    rating: 4.9,
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    description:
      "M2 çip ile güçlendirilmiş profesyonel tablet. Apple Pencil desteği ile yaratıcılığınızı serbest bırakın.",
    price: "₺32.999",
    originalPrice: "₺35.999",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
    rating: 4.7,
  },
  {
    id: 4,
    name: "AirPods Pro 2",
    description:
      "Aktif gürültü engelleme teknolojisi ile kristal berraklığında ses kalitesi. Uzun pil ömrü ve hızlı şarj.",
    price: "₺8.999",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=300&fit=crop",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra",
    description:
      "200MP kamera sistemi ve S Pen desteği ile güçlü Android flagship telefon. AI destekli özellikler.",
    price: "₺42.999",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop",
    rating: 4.5,
  },
  {
    id: 6,
    name: "Dell XPS 13",
    description:
      "Ultra-ince tasarım ve güçlü performans. İş dünyası için optimize edilmiş premium ultrabook.",
    price: "₺35.999",
    originalPrice: "₺39.999",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop",
    rating: 4.4,
  },
];

export const ProductSection = () => {
  const { t } = useTranslation("common");

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1320] mb-4">
            {t("featured_title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0B74FF] to-[#00C2A8] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            En popüler ve en çok tercih edilen teknoloji ürünlerini keşfedin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              rating={product.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
