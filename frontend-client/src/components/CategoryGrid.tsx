"use client";
import { useTranslation } from "react-i18next";

const categories = [
  {
    name: "category_a",
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=300&fit=crop",
    href: "/category-a",
  },
  {
    name: "category_b",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
    href: "/category-b",
  },
  {
    name: "category_c",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    href: "/category-c",
  },
  {
    name: "category_d",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
    href: "/category-d",
  },
];

export const CategoryGrid = () => {
  const { t } = useTranslation("common");

  return (
    <section className="py-16 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1320] mb-4">
            {t("categories_title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0B74FF] to-[#00C2A8] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.href}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B74FF]/30 to-[#00C2A8]/30 opacity-80" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-white text-center px-4 transform group-hover:scale-110 transition-transform duration-300">
                    {t(category.name)}
                  </h3>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#0B74FF] to-[#00C2A8] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
