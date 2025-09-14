"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Search, ShoppingCart, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "./LanguageSelector";
import Link from "next/link";

export const Navbar = () => {
  const { t } = useTranslation("common");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { name: t("category_a"), href: "/category-a" },
    { name: t("category_b"), href: "/category-b" },
    { name: t("category_c"), href: "/category-c" },
    { name: t("category_d"), href: "/category-d" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 transition-all duration-300 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-[#0B74FF] to-[#00C2A8] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-xl font-bold text-[#0B74FF] hidden sm:inline">
                TechnoSpark
              </span>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-[#0B1320] hover:text-[#0B74FF] transition-colors font-medium"
            >
              {t("nav_home")}
            </Link>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                className="flex items-center space-x-1 text-[#0B1320] hover:text-[#0B74FF] transition-colors font-medium"
              >
                <span>{t("nav_categories")}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isCategoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isCategoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {categories.map((category, index) => (
                    <a
                      key={index}
                      href={category.href}
                      className="block px-4 py-3 text-[#0B1320] hover:bg-gray-50 hover:text-[#0B74FF] transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {category.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/about"
              className="text-[#0B1320] hover:text-[#0B74FF] transition-colors font-medium"
            >
              {t("nav_about")}
            </a>
            <a
              href="/contact"
              className="text-[#0B1320] hover:text-[#0B74FF] transition-colors font-medium"
            >
              {t("nav_contact")}
            </a>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />

            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <Search className="h-5 w-5" />
              <span className="sr-only">{t("search")}</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-gray-100 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#00C2A8] text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
              <span className="sr-only">{t("cart")}</span>
            </Button>

            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <User className="h-5 w-5" />
              <span className="sr-only">{t("profile")}</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
