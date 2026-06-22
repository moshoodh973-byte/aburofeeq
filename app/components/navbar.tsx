"use client";

import { useState } from "react";
import { ShoppingCart, User, Menu, X, Search } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full border-b bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="text-xl font-bold text-green-900">
            Abu-rofeeq
          </div>

          {/* Desktop Nav */}
          <div>
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700 cursor-pointer">
            <Link href={"/"}>
            <li className="cursor-pointer">Home</li>
            </Link>

            <Link href={"/shop"}>
            <li>shop</li>
            </Link>
                
            <Link href={"/contact"}>
            <li>contact</li>
            </Link>
            <Link href={"/about-Us"}>
            <li>About</li>
            </Link>
          </ul>
          </div>
          {/* <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <lib href="#" className="hover:text-green-700">Home</a>
            <a href="#" className="hover:text-green-700">Shop</a>
            <a href="#" className="hover:text-green-700">Categories</a>
            <a href="#" className="hover:text-green-700">Offers</a>
          </nav> */}

          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-full w-64">
            <Search size={16} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search provisions..."
              className="bg-transparent outline-none px-2 text-sm w-full"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <ShoppingCart className="cursor-pointer text-gray-700 hover:text-green-700" />
            <User className="cursor-pointer text-gray-700 hover:text-green-700" />

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-3 pb-4 space-y-3">
            <a className="block" href="#">Home</a>
            <Link href={"/shop"}>
            <h1>Shop</h1>
            </Link>
            <a className="block" href="#">Contact</a>
            {/* <a className="block" href="#">Offers</a> */}

            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full">
              <Search size={16} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none px-2 text-sm w-full"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}