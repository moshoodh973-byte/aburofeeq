"Use client"
import Navbar from "../components/navbar";
import Footer from "../components/footer";

import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  ShoppingBasket,
} from "lucide-react";


export default function ShopPage() {
   
  const products = [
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
    },
    {
      id: 5,
      name: "Ijebu Yellow Garri",
      weight: "5kg Bag",
      category: "RICE & GRAINS",
      price: "₦6,500",
      image: "rice bag.jpg",
    },
    {
      id: 6,
      name: "Premium Semolina",
      weight: "2kg Pack",
      category: "FLOUR & BAKING",
      price: "15,500",
      image: "/semovita.jpg",
    },
  ];

  return (
    <main className="bg-[#f8f7f4] min-h-screen">
      <Navbar/>

      {/* <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

          <h1 className="text-4xl font-bold text-green-950">
            Abu-rofeeq store
          </h1>

          <ul className="hidden md:flex gap-12">
            <Link href={"/"}>
            <li>Home</li>
            </Link>
            <li className="font-semibold border-b-2 border-green-900">
              Shop
            </li>
            <li>Deals</li>
          </ul>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center border rounded-full px-4 py-3 w-80">
              <Search size={18} />
              <input
                placeholder="Search provisions..."
                className="ml-3 outline-none bg-transparent w-full"
              />
            </div>

            <ShoppingCart />
            <User />
          </div>
        </div>
      </nav> */} 

      {/* MAIN CONTENT */}

      <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-12 gap-10">

        {/* SIDEBAR */}
{/* 
        <aside className="col-span-3">

          <h2 className="text-4xl font-semibold mb-8">
            Filters
          </h2>

          <div className="border-b pb-8">
            <h3 className="font-semibold mb-5">
              Category
            </h3>

            <div className="space-y-3">

              <label className="flex gap-3">
                <input type="checkbox" checked readOnly />
                All Provisions
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Rice & Grains
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Beans & Legumes
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Flour & Baking
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Oils & Spices
              </label>

            </div>
          </div>

          <div className="border-b py-8">
            <h3 className="font-semibold mb-5">
              Price Range
            </h3>

            <input
              type="range"
              className="w-full"
            />

            <div className="flex justify-between mt-3 text-sm">
              <span>₦0</span>
              <span>₦50,000+</span>
            </div>
          </div>

          <div className="pt-8">
            <h3 className="font-semibold mb-5">
              Brand
            </h3>

            <div className="space-y-3">
              <label className="flex gap-3">
                <input type="checkbox" />
                Mama Gold
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Honeywell
              </label>

              <label className="flex gap-3">
                <input type="checkbox" />
                Dangote
              </label>
            </div>
          </div>
        </aside> */}

        {/* PRODUCTS */}

        <section className="col-span-9">

          <div className="flex justify-between items-center mb-10">

            <div>
              <h2 className="text-5xl font-bold text-green-950">
                Provisions & Grains
              </h2>

              <p className="text-gray-500 mt-2">
                Showing 1-12 of 84 results
              </p>
            </div>
{/* 
            <button className="border rounded-xl px-5 py-3 flex items-center gap-2">
              Newest Arrivals
              <ChevronDown size={18} />
            </button> */}
          </div>

          {/* GRID */}

          <div className="grid grid-cols-3 gap-8">

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl p-4 shadow-sm"
              >
                <div className="relative">

                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-orange-100 px-3 py-1 rounded-full text-sm">
                      {product.badge}
                    </span>
                  )}

                  {product.sale && (
                    <span className="absolute top-3 left-3 bg-red-100 px-3 py-1 rounded-full text-red-600 text-sm">
                      Sale -10%
                    </span>
                  )}

                  <img
                    src={product.image}
                    alt={product.name}
                    className="rounded-2xl h-72 w-full object-cover"
                  />
                </div>

                <div className="mt-5">

                  <p className="text-xs text-gray-400 uppercase">
                    {product.category}
                  </p>

                  <h3 className="font-bold text-2xl mt-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {product.weight}
                  </p>

                  <div className="flex justify-between items-center mt-5">

                    <h4 className="font-bold text-4xl text-green-950">
                      {product.price}
                    </h4>

                    <button className="bg-green-900 text-white p-3 rounded-xl">
                      <ShoppingBasket />
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* PAGINATION */}

          <div className="flex flex-col items-center mt-14">

            {/* <button className="bg-green-900 text-white px-12 py-4 rounded-full">
              Load More Products
            </button> */}

            {/* <div className="flex gap-8 mt-8">

              <span className="bg-gray-200 w-10 h-10 rounded-full flex items-center justify-center">
                1
              </span>

              <span>2</span> */}
              {/* <span>3</span>
              <span>...</span>
              <span>7</span> */}

            {/* </div> */}
          </div>

        </section>
      </div>

      {/* FOOTER */}

      {/* <footer className="bg-[#ebe8df] mt-20">

        <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-4 gap-10">

          <div>
            <h2 className="text-4xl font-bold">
              Abu-rofeeq
            </h2>

            <p className="mt-4 text-gray-600">
              Your trusted source for premium provisions and high-quality staples.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li>About Us</li> 
              <li>Contact</li>:09130729033
              <li>Shipping Policy</li>
            </ul>
           </div>

          <div>
            <h3 className="font-semibold mb-4">
              Customer Service
            </h3>

            <ul className="space-y-2">
              <li>Privacy</li>
              <li>Terms</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Newsletter
            </h3>

            <p className="mb-4">
              Stay updated on our weekly deals.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="aburofeeqstore@gmail.com"
                className="flex-1 rounded-l-lg px-4 py-3"
              />

              <button className="bg-green-900 text-white px-6 rounded-r-lg">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t py-5 text-center text-gray-600">
          © 2026 Abu-rofeeq Provisions. Quality & Freshness Guaranteed.
        </div>

      </footer> */}
      <Footer/>
    </main>
  );
}