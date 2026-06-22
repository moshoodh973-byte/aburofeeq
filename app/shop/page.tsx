"use client";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { ShoppingBasket } from "lucide-react";

type Product = {
  id: number;
  name: string;
  weight: string;
  category: string;
  price: string;
  image: string;
  badge?: string;
  sale?: boolean;
};

export default function ShopPage() {
  const products: Product[] = [
    {
      id: 1,
      name: "Premium Parboiled Rice",
      weight: "5kg Economy Bag",
      category: "RICE & GRAINS",
      price: "₦53,500",
      image: "/rice wuwo.jpg",
      badge: "Top Rated",
    },
    {
      id: 2,
      name: "Oloyin Honey Beans",
      weight: "2kg Plastic Pack",
      category: "BEANS",
      price: "₦4,200",
      image: "/beans.jpg",
      sale: true,
    },
    {
      id: 3,
      name: "Golden Wheat Flour",
      weight: "10kg Family Size",
      category: "FLOUR & BAKING",
      price: "₦60,000",
      image: "/flour.jpg",
    },
    {
      id: 4,
      name: "Vegetable Cooking Oil",
      weight: "5 Liters Jerrycan",
      category: "OILS",
      price: "₦15,800",
      image: "/kings.jpg",
      sale: true,
    },
    {
      id: 5,
      name: "Ijebu Yellow Garri",
      weight: "5kg Bag",
      category: "RICE & GRAINS",
      price: "₦6,500",
      image: "/rice bag.jpg",
    },
    {
      id: 6,
      name: "Premium Semolina",
      weight: "2kg Pack",
      category: "FLOUR & BAKING",
      price: "₦15,500",
      image: "/semovita.jpg",
      badge: "Popular",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-green-950">
            Provisions & Grains
          </h1>

          <p className="text-gray-500 mt-2">
            Fresh groceries and household essentials
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative">
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium z-10">
                    {product.badge}
                  </span>
                )}

                {product.sale && (
                  <span className="absolute top-3 right-3 bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium z-10">
                    Sale -10%
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />
              </div>

              <div className="p-5">
                <p className="text-xs text-gray-400 uppercase tracking-wide">
                  {product.category}
                </p>

                <h2 className="text-xl font-bold mt-2">
                  {product.name}
                </h2>

                <p className="text-gray-500 mt-1">
                  {product.weight}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-3xl font-bold text-green-950">
                    {product.price}
                  </span>

                  <button className="bg-green-900 hover:bg-green-800 text-white p-3 rounded-xl transition">
                    <ShoppingBasket size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}