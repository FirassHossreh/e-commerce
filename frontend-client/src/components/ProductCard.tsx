"use client";

import { useTranslation } from "react-i18next";
import { MessageCircle, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: number;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating?: number;
  whatsappNumber?: string;
}

export const ProductCard = ({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  rating = 4.5,
  whatsappNumber = "TELEFONNUMARASI",
}: ProductCardProps) => {
  const { t } = useTranslation("common");

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Merhaba! ${name} ürünü hakkında bilgi almak istiyorum.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-200">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Wishlist Button */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transform translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>

        {/* Discount Badge */}
        {originalPrice && (
          <div className="absolute top-4 left-4 bg-[#00C2A8] text-white px-3 py-1 rounded-full text-sm font-semibold">
            -20%
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">({rating})</span>
        </div>

        {/* Product Name */}
        <h3 className="text-xl font-semibold text-[#0B1320] mb-2 group-hover:text-[#0B74FF] transition-colors">
          {name}
        </h3>

        {/* Product Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-[#0B74FF]">{price}</span>
            {originalPrice && (
              <span className="text-lg text-gray-500 line-through">
                {originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* WhatsApp Button */}
        <Button
          onClick={handleWhatsAppClick}
          className="w-full group/btn bg-[#00C2A5]"
          size="lg"
        >
          <MessageCircle className="w-5 h-5 mr-2 group-hover/btn:animate-bounce" />
          {t("whatsapp_contact")}
        </Button>
      </div>
    </div>
  );
};
