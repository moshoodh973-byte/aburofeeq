import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

export default function AboutPage() {
  const offerings = [
    "Premium Rice & Grains",
    "Beans & Legumes",
    "Flour & Baking Ingredients",
    "Cooking Oils & Spices",
    "Soft Drinks & Beverages",
    "Snacks & Confectioneries",
    "Everyday Grocery Essentials",
  ];

  const reasons = [
    "High-quality products sourced from trusted brands",
    "Affordable and competitive pricing",
    "Easy and secure online shopping experience",
    "Fast and reliable delivery service",
    "Excellent customer support",
    "Fresh products you can trust",
  ];

  return (
    <>
      <Navbar />

      <main className="bg-gray-50">

        {/* HERO SECTION */}
        <section className="bg-gradient-to-r from-green-900 to-green-700 text-white py-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              About Abu-rofeeq Store
            </h1>

            <p className="max-w-3xl mx-auto text-lg md:text-xl text-green-100">
              Your trusted online provision store providing quality groceries,
              household essentials, and fresh products at affordable prices.
            </p>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-white rounded-3xl shadow-lg p-10 md:p-16">
            <h2 className="text-4xl font-bold text-green-950 mb-6">
              Welcome to Abu-rofeeq Store
            </h2>

            <p className="text-gray-600 text-lg leading-8">
              At Abu-rofeeq Store, we are committed to making grocery shopping
              simple, affordable, and convenient for individuals, families,
              and businesses.
            </p>

            <p className="text-gray-600 text-lg leading-8 mt-5">
              As a trusted online provision store, we provide high-quality food
              staples and everyday essentials that help keep your kitchen stocked
              and your household running smoothly.
            </p>

            <p className="text-gray-600 text-lg leading-8 mt-5">
              From premium rice and beans to flour, cooking oil, beverages,
              snacks, and baking ingredients, we carefully source products
              that meet the highest standards of quality and freshness.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="bg-green-900 text-white rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Our Mission
            </h2>

            <p className="max-w-4xl mx-auto text-lg leading-8">
              Our mission is to provide customers with easy access to quality
              provisions at competitive prices while delivering an exceptional
              shopping experience built on trust, convenience, and reliability.
            </p>
          </div>
        </section>

        {/* WHAT WE OFFER */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <h2 className="text-5xl font-bold text-center text-green-950 mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {offerings.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
              >
                <ShoppingBag
                  className="text-green-800 mb-4"
                  size={40}
                />

                <h3 className="font-semibold text-xl">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold text-center text-green-950 mb-16">
              Why Choose Abu-rofeeq Store?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-gray-50 p-8 rounded-3xl shadow">
                <ShieldCheck
                  className="text-green-800 mb-4"
                  size={42}
                />

                <h3 className="font-bold text-xl mb-3">
                  Quality Assurance
                </h3>

                <p className="text-gray-600">
                  We source products from trusted suppliers to ensure
                  freshness and premium quality.
                </p>
              </div>

              <div className="bg-gray-50 p-8 rounded-3xl shadow">
                <Truck
                  className="text-green-800 mb-4"
                  size={42}
                />

                <h3 className="font-bold text-xl mb-3">
                  Fast Delivery
                </h3>

                <p className="text-gray-600">
                  Reliable and timely delivery to your doorstep.
                </p>
              </div>

              <div className="bg-gray-50 p-8 rounded-3xl shadow">
                <HeartHandshake
                  className="text-green-800 mb-4"
                  size={42}
                />

                <h3 className="font-bold text-xl mb-3">
                  Customer First
                </h3>

                <p className="text-gray-600">
                  We prioritize customer satisfaction and provide
                  excellent support at every step.
                </p>
              </div>

            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 mb-4 bg-green-50 p-4 rounded-xl"
                >
                  <span className="text-green-700 text-xl">✔</span>
                  <p>{reason}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-green-900 text-white">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-5xl font-bold mb-6">
              Shop With Confidence
            </h2>

            <p className="text-lg text-green-100 mb-8">
              Discover quality provisions, affordable prices,
              and excellent customer service all in one place.
            </p>

            <button className="bg-white text-green-900 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition">
              Start Shopping
            </button>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}