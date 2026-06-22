import Image from "next/image";
import { ArrowRight, ShoppingCart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-green-950 to-green-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT CONTENT */}
        <div className="flex-1">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-800/40 px-4 py-2 rounded-full text-sm mb-6">
            🌿 Premium Quality
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Quality Provisions for Your Modern{" "}
            <span className="text-green-400">Kitchen</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-gray-200 max-w-lg">
            From farm-fresh rice to premium baking essentials, we bring the finest
            ingredients straight to your doorstep.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-medium">
              <ShoppingCart size={18} />
              Shop Now
            </button>

            <button className="flex items-center gap-2 border border-white/40 px-6 py-3 rounded-lg hover:bg-white/10">
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap gap-6 mt-10 text-sm text-gray-200">
            <div>
              <p className="font-semibold text-white">🌾 Farm Fresh</p>
              <p>Direct from trusted farms</p>
            </div>

            <div>
              <p className="font-semibold text-white">✔ Premium Quality</p>
              <p>Carefully selected items</p>
            </div>

            <div>
              <p className="font-semibold text-white">🚚 Fast Delivery</p>
              <p>Quick and reliable service</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 relative">
          <div className="relative w-full h-[500px] md:h-[500px]">
            <Image
              src="/store.jpg" 
              alt="Provisions"
              fill
              className="object-cover rounded-2xl"
              priority
            />
          </div>

          {/* floating card */}
          <div className="absolute bottom-6 left-6 bg-white text-black px-4 py-3 rounded-xl shadow-lg">
            <p className="text-sm font-semibold"> Fresh Stock Available</p>
          </div>
        </div>

      </div>
    </section>
  );
}